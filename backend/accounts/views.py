
import json
import secrets
from datetime import timedelta

from django.conf import settings
from django.contrib.auth import authenticate, login, get_user_model
from django.contrib.auth.hashers import make_password, check_password
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.mail import send_mail
from django.core.validators import validate_email
from django.db import transaction, IntegrityError
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.utils import timezone
from django.views.decorators.csrf import ensure_csrf_cookie, csrf_protect
from django.views.decorators.http import require_GET, require_POST

from .models import (
    CollegeProfile,
    AdminPasswordResetOTP,
    StudentAccount,
    ParentAccount,
)

User = get_user_model()

STUDENT_PASSWORD_SPECIAL_CHARACTERS = ("@", "#", "$", "!", "*")


# ==================================================
# COMMON HELPERS
# ==================================================

def profile_to_dict(profile, request):
    logo_url = profile.logo_url or ""

    if profile.logo:
        logo_url = request.build_absolute_uri(profile.logo.url)

    return {
        "id": profile.id,
        "collegeName": profile.college_name,
        "logoUrl": logo_url,
        "address": profile.address,
        "pincode": profile.pincode,
        "email": profile.email,
        "contactNumber": profile.contact_number,
        "website": profile.website,
        "campusPhoto": profile.campus_photo,
        "tagline": profile.tagline,
        "facilities": profile.facilities,
        "updatedAt": profile.updated_at.isoformat(),
    }


def get_request_data(request):
    try:
        return json.loads(request.body or "{}")
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None


def clean_value(data, key):
    value = data.get(key, "")
    return value.strip() if isinstance(value, str) else ""


def valid_email(email):
    try:
        validate_email(email)
        return True
    except ValidationError:
        return False


def valid_contact_number(contact_number):
    return (
        isinstance(contact_number, str)
        and len(contact_number) == 10
        and contact_number.isdigit()
    )


# ==================================================
# CSRF TOKEN
# ==================================================

@ensure_csrf_cookie
@require_GET
def csrf_token_view(request):
    token = get_token(request)

    response = JsonResponse({
        "message": "CSRF cookie set successfully.",
        "csrfToken": token,
    })

    return response


# ==================================================
# ADMIN LOGIN
# ==================================================

@csrf_protect
@require_POST
def admin_login_view(request):
    data = get_request_data(request)

    if data is None:
        return JsonResponse(
            {"message": "Invalid request data."},
            status=400,
        )

    username = data.get("username", "")
    password = data.get("password", "")

    if not isinstance(username, str) or not isinstance(password, str):
        return JsonResponse(
            {"message": "Invalid username or password format."},
            status=400,
        )

    username = username.strip()

    if not username or not password:
        return JsonResponse(
            {"message": "Username and password are required."},
            status=400,
        )

    user = authenticate(
        request,
        username=username,
        password=password,
    )

    if user is None or not user.is_active or not user.is_superuser:
        return JsonResponse(
            {"message": "Invalid admin username or password."},
            status=401,
        )

    login(request, user)

    return JsonResponse({
        "message": "Admin login successful.",
        "username": user.username,
        "role": "superadmin",
    })


# ==================================================
# ADMIN FORGOT PASSWORD
# ==================================================

@csrf_protect
@require_POST
def admin_forgot_password_view(request):
    data = get_request_data(request)

    if data is None:
        return JsonResponse(
            {"message": "Invalid request data."},
            status=400,
        )

    email = data.get("email", "")

    if not isinstance(email, str) or not email.strip():
        return JsonResponse(
            {"message": "Please enter a valid email address."},
            status=400,
        )

    email = email.strip().lower()

    if not settings.EMAIL_HOST_USER or not settings.EMAIL_HOST_PASSWORD:
        return JsonResponse(
            {"message": "Email service is not configured."},
            status=503,
        )

    user = User.objects.filter(
        email__iexact=email,
        is_superuser=True,
        is_active=True,
    ).first()

    generic_response = {
        "message": (
            "If this email belongs to an active admin account, "
            "a password reset OTP will be sent."
        )
    }

    if not user:
        return JsonResponse(generic_response)

    now = timezone.now()

    if AdminPasswordResetOTP.objects.filter(
        user=user,
        created_at__gte=now - timedelta(seconds=60),
    ).exists():
        return JsonResponse(generic_response)

    otp = f"{secrets.randbelow(1000000):06d}"

    reset_record = AdminPasswordResetOTP.objects.create(
        user=user,
        otp_hash=make_password(otp),
        expires_at=now + timedelta(minutes=10),
    )

    try:
        send_mail(
            "SPARK COLLEGE - Admin Password Reset OTP",
            (
                f"Hello {user.username},\n\n"
                f"Your password reset OTP is: {otp}\n\n"
                "This OTP is valid for 10 minutes and can only be used once.\n\n"
                "SPARK COLLEGE"
            ),
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            fail_silently=False,
        )
    except Exception:
        reset_record.delete()
        return JsonResponse(
            {"message": "Unable to send OTP. Please try again later."},
            status=503,
        )

    return JsonResponse(generic_response)


@csrf_protect
@require_POST
def admin_reset_password_view(request):
    data = get_request_data(request)

    if data is None:
        return JsonResponse(
            {"message": "Invalid request data."},
            status=400,
        )

    email = clean_value(data, "email").lower()
    otp = clean_value(data, "otp")
    new_password = data.get("new_password", "")

    if (
        not isinstance(new_password, str)
        or not email
        or len(otp) != 6
        or not otp.isdigit()
        or not new_password
    ):
        return JsonResponse(
            {"message": "Please enter valid reset details."},
            status=400,
        )

    user = User.objects.filter(
        email__iexact=email,
        is_superuser=True,
        is_active=True,
    ).first()

    if not user:
        return JsonResponse(
            {"message": "Invalid or expired OTP."},
            status=400,
        )

    try:
        with transaction.atomic():
            record = (
                AdminPasswordResetOTP.objects.select_for_update()
                .filter(user=user, used=False)
                .order_by("-created_at")
                .first()
            )

            if (
                not record
                or record.expires_at <= timezone.now()
                or record.attempts >= 5
            ):
                return JsonResponse(
                    {"message": "Invalid or expired OTP."},
                    status=400,
                )

            if not check_password(otp, record.otp_hash):
                record.attempts += 1
                record.save(update_fields=["attempts"])
                return JsonResponse(
                    {"message": "Invalid or expired OTP."},
                    status=400,
                )

            try:
                validate_password(new_password, user)
            except ValidationError as error:
                return JsonResponse(
                    {"message": " ".join(error.messages)},
                    status=400,
                )

            user.set_password(new_password)
            user.save(update_fields=["password"])

            AdminPasswordResetOTP.objects.filter(
                user=user,
                used=False,
            ).update(used=True)

    except Exception:
        return JsonResponse(
            {"message": "Password reset failed. Please try again."},
            status=500,
        )

    return JsonResponse({
        "message": (
            "Admin password reset successful. "
            "Please log in again."
        )
    })


# ==================================================
# STUDENT LOGIN - AUTOMATIC ACCOUNT CREATION
# First password = Roll Number
# ==================================================

@csrf_protect
@require_POST
def student_login_view(request):
    data = get_request_data(request)

    if data is None:
        return JsonResponse(
            {"message": "Invalid request data."},
            status=400,
        )

    roll_number = clean_value(data, "roll_number")
    email = clean_value(data, "email").lower()
    password = data.get("password", "")

    try:
        semester = int(data.get("semester"))
    except (TypeError, ValueError):
        return JsonResponse(
            {"message": "Invalid semester."},
            status=400,
        )

    if (
        not roll_number
        or not email
        or not valid_email(email)
        or not isinstance(password, str)
        or not password
    ):
        return JsonResponse(
            {"message": "Enter valid login details."},
            status=400,
        )

    if semester < 1 or semester > 8:
        return JsonResponse(
            {"message": "Semester must be between 1 and 8."},
            status=400,
        )

    account = StudentAccount.objects.filter(
        roll_number__iexact=roll_number
    ).first()

    if account is None:
        if password != roll_number:
            return JsonResponse(
                {
                    "message": (
                        "First login password must be your roll number."
                    )
                },
                status=401,
            )

        try:
            with transaction.atomic():
                account = StudentAccount.objects.create(
                    roll_number=roll_number,
                    email=email,
                    semester=semester,
                    password=make_password(roll_number),
                    email_verified=True,
                    must_change_password=True,
                )
        except IntegrityError:
            account = StudentAccount.objects.filter(
                roll_number__iexact=roll_number
            ).first()

            if account is None:
                return JsonResponse(
                    {"message": "Unable to create student account."},
                    status=500,
                )

    if (
        account.email.lower() != email
        or account.semester != semester
        or not account.email_verified
    ):
        return JsonResponse(
            {"message": "Student login details do not match."},
            status=401,
        )

    if not check_password(password, account.password):
        return JsonResponse(
            {"message": "Invalid student login details."},
            status=401,
        )

    if account.must_change_password:
        return JsonResponse({
            "message": "First login detected. Please set your new password.",
            "password_setup_required": True,
            "account_type": "student",
            "roll_number": account.roll_number,
            "email": account.email,
            "semester": account.semester,
        })

    request.session.cycle_key()
    request.session["student_account_id"] = account.id
    request.session["account_type"] = "student"

    return JsonResponse({
        "message": "Student login successful.",
        "account_type": "student",
        "roll_number": account.roll_number,
        "email": account.email,
        "semester": account.semester,
    })


# ==================================================
# STUDENT FIRST-LOGIN PASSWORD SETUP
# New password = Roll Number + exactly one special character
# ==================================================

@csrf_protect
@require_POST
def student_set_initial_password_view(request):
    data = get_request_data(request)

    if data is None:
        return JsonResponse(
            {"message": "Invalid request data."},
            status=400,
        )

    roll_number = clean_value(data, "roll_number")
    email = clean_value(data, "email").lower()
    temporary_password = data.get("temporary_password", "")
    new_password = data.get("new_password", "")

    try:
        semester = int(data.get("semester"))
    except (TypeError, ValueError):
        return JsonResponse(
            {"message": "Invalid semester."},
            status=400,
        )

    if (
        not roll_number
        or not email
        or not valid_email(email)
        or not isinstance(temporary_password, str)
        or not isinstance(new_password, str)
    ):
        return JsonResponse(
            {"message": "Enter valid password setup details."},
            status=400,
        )

    if semester < 1 or semester > 8:
        return JsonResponse(
            {"message": "Semester must be between 1 and 8."},
            status=400,
        )

    allowed_passwords = {
        f"{roll_number}{character}"
        for character in STUDENT_PASSWORD_SPECIAL_CHARACTERS
    }

    if new_password not in allowed_passwords:
        return JsonResponse(
            {
                "message": (
                    "Password must be your roll number followed by exactly "
                    "one special character: @, #, $, ! or *."
                )
            },
            status=400,
        )

    try:
        with transaction.atomic():
            account = (
                StudentAccount.objects.select_for_update()
                .filter(
                    roll_number__iexact=roll_number,
                    email__iexact=email,
                    semester=semester,
                    email_verified=True,
                )
                .first()
            )

            if not account:
                return JsonResponse(
                    {"message": "Student account details do not match."},
                    status=404,
                )

            if not account.must_change_password:
                return JsonResponse(
                    {
                        "message": (
                            "Your first-login password setup is already "
                            "complete. Please log in."
                        )
                    },
                    status=400,
                )

            if (
                temporary_password != account.roll_number
                or not check_password(
                    temporary_password,
                    account.password,
                )
            ):
                return JsonResponse(
                    {"message": "Incorrect temporary password."},
                    status=401,
                )

            account.password = make_password(new_password)
            account.must_change_password = False

            account.save(
                update_fields=[
                    "password",
                    "must_change_password",
                    "updated_at",
                ]
            )

    except Exception:
        return JsonResponse(
            {"message": "Password setup failed. Please try again."},
            status=500,
        )

    return JsonResponse({
        "message": (
            "Your password has been set successfully. "
            "Please log in with your new password."
        ),
        "password_setup_required": False,
    })


# ==================================================
# PARENT LOGIN - AUTOMATIC ACCOUNT CREATION
# ==================================================

@csrf_protect
@require_POST
def parent_login_view(request):
    data = get_request_data(request)

    if data is None:
        return JsonResponse(
            {"message": "Invalid request data."},
            status=400,
        )

    email = clean_value(data, "email").lower()
    roll_number = clean_value(data, "roll_number")
    contact_number = clean_value(data, "contact_number")
    password = data.get("password", "")

    if (
        not email
        or not valid_email(email)
        or not roll_number
        or not valid_contact_number(contact_number)
        or not isinstance(password, str)
        or len(password) < 8
    ):
        return JsonResponse(
            {
                "message": (
                    "Enter a valid email, student roll number, "
                    "10-digit contact number and password "
                    "(minimum 8 characters)."
                )
            },
            status=400,
        )

    try:
        with transaction.atomic():
            account = (
                ParentAccount.objects.select_for_update()
                .filter(
                    email__iexact=email,
                    roll_number__iexact=roll_number,
                )
                .first()
            )

            if account is None:
                account = ParentAccount.objects.create(
                    email=email,
                    roll_number=roll_number,
                    contact_number=contact_number,
                    password=make_password(password),
                    email_verified=True,
                )
                created = True

            else:
                created = False

                if account.contact_number != contact_number:
                    return JsonResponse(
                        {"message": "Contact number does not match."},
                        status=401,
                    )

                if not check_password(password, account.password):
                    return JsonResponse(
                        {"message": "Invalid parent login details."},
                        status=401,
                    )

    except IntegrityError:
        return JsonResponse(
            {
                "message": (
                    "Parent account already exists. "
                    "Please check your login details."
                )
            },
            status=409,
        )

    request.session.cycle_key()
    request.session["parent_account_id"] = account.id
    request.session["account_type"] = "parent"

    return JsonResponse({
        "message": (
            "Parent account created successfully."
            if created else "Parent login successful."
        ),
        "account_created": created,
        "account_type": "parent",
        "id": account.id,
        "email": account.email,
        "roll_number": account.roll_number,
        "contact_number": account.contact_number,
    }, status=201 if created else 200)


# ==================================================
# COLLEGE PROFILE
# ==================================================

@require_GET
def college_profile_view(request):
    profile = CollegeProfile.get_profile()
    return JsonResponse(profile_to_dict(profile, request))


@csrf_protect
@require_POST
def update_college_profile_view(request):
    if not request.user.is_authenticated or not request.user.is_active:
        return JsonResponse(
            {"message": "Authentication required."},
            status=401,
        )

    if not request.user.is_superuser:
        return JsonResponse(
            {"message": "Permission denied."},
            status=403,
        )

    try:
        if (
            request.content_type
            and request.content_type.startswith("multipart/form-data")
        ):
            data = request.POST
        else:
            data = json.loads(request.body or "{}")
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse(
            {"message": "Invalid request data."},
            status=400,
        )

    profile = CollegeProfile.get_profile()

    field_map = {
        "collegeName": "college_name",
        "address": "address",
        "pincode": "pincode",
        "email": "email",
        "contactNumber": "contact_number",
        "website": "website",
        "campusPhoto": "campus_photo",
        "tagline": "tagline",
    }

    for incoming, model_field in field_map.items():
        if incoming in data:
            setattr(
                profile,
                model_field,
                str(data.get(incoming, "")).strip(),
            )

    if "facilities" in data:
        try:
            facilities = data.get("facilities")

            if isinstance(facilities, str):
                facilities = json.loads(facilities)

            if not isinstance(facilities, list):
                return JsonResponse(
                    {"message": "Facilities must be a list."},
                    status=400,
                )

            profile.facilities = facilities

        except (json.JSONDecodeError, TypeError):
            return JsonResponse(
                {"message": "Invalid facilities data."},
                status=400,
            )

    uploaded_logo = request.FILES.get("logo")

    if uploaded_logo:
        profile.logo = uploaded_logo

    if "logoUrl" in data:
        profile.logo_url = str(data.get("logoUrl", "")).strip()

    profile.save()

    return JsonResponse({
        "message": "College profile updated successfully.",
        "profile": profile_to_dict(profile, request),
    })
