
from django.db import transaction
from django.shortcuts import get_object_or_404
from django.core.mail import send_mail
from django.conf import settings

from rest_framework import generics, status
from rest_framework.permissions import IsAdminUser, AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import PermissionDenied

from .models import (
    StudentFeedback,
    ParentFeedback,
    FeedbackForm,
    FeedbackFormVersion,
)

from .Serializers import (
    StudentFeedbackSerializer,
    ParentFeedbackSerializer,
)


# =====================================================
# COMMON HELPERS
# =====================================================

def require_superuser(request):
    if (
        not request.user.is_authenticated
        or not request.user.is_superuser
        or not request.user.is_active
    ):
        raise PermissionDenied(
            "Only an active super administrator can manage forms."
        )


def validate_form_type(form_type):
    return form_type in ["student", "parent"]


# =====================================================
# STUDENT FEEDBACK - INSERT + READ
# =====================================================

class StudentFeedbackListCreateView(generics.ListCreateAPIView):
    serializer_class = StudentFeedbackSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = StudentFeedback.objects.all().order_by("-submitted_at")

        if (
            self.request.user.is_authenticated
            and self.request.user.is_staff
        ):
            return queryset

        roll_number = self.request.query_params.get(
            "roll_number", ""
        ).strip()

        email = self.request.query_params.get(
            "email", ""
        ).strip()

        semester = self.request.query_params.get(
            "semester", ""
        ).strip()

        if not roll_number or not email or not semester:
            return StudentFeedback.objects.none()

        return queryset.filter(
            roll_number__iexact=roll_number,
            email__iexact=email,
            semester=semester
        )


# =====================================================
# STUDENT FEEDBACK - ONE-TIME UPDATE
# =====================================================

class StudentFeedbackUpdateView(generics.UpdateAPIView):
    queryset = StudentFeedback.objects.all()
    serializer_class = StudentFeedbackSerializer
    permission_classes = [AllowAny]
    lookup_field = "feedback_id"

    def patch(self, request, *args, **kwargs):
        with transaction.atomic():

            feedback = get_object_or_404(
                StudentFeedback.objects.select_for_update(),
                feedback_id=kwargs["feedback_id"]
            )

            if (
                str(request.data.get("roll_number", "")).strip().lower()
                != feedback.roll_number.strip().lower()
                or
                str(request.data.get("email", "")).strip().lower()
                != feedback.email.strip().lower()
                or
                str(request.data.get("semester", ""))
                != str(feedback.semester)
            ):
                return Response(
                    {"error": "Student details do not match."},
                    status=status.HTTP_403_FORBIDDEN
                )

            if feedback.edit_used:
                return Response(
                    {
                        "error": (
                            "You have already used your one-time edit."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            allowed_fields = {
                "answers",
                "answer_scores",
                "suggestions"
            }

            update_data = {
                key: request.data[key]
                for key in allowed_fields
                if key in request.data
            }

            if not update_data:
                return Response(
                    {"error": "No update data provided."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            serializer = self.get_serializer(
                feedback,
                data=update_data,
                partial=True
            )

            serializer.is_valid(raise_exception=True)
            serializer.save(edit_used=True)

            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )


# =====================================================
# STUDENT FEEDBACK - DELETE (ADMIN ONLY) + EMAIL
# =====================================================

class StudentFeedbackDeleteView(generics.DestroyAPIView):
    queryset = StudentFeedback.objects.all()
    serializer_class = StudentFeedbackSerializer
    lookup_field = "feedback_id"
    permission_classes = [IsAdminUser]

    def destroy(self, request, *args, **kwargs):
        feedback = self.get_object()

        recipient_email = feedback.email
        feedback_id = feedback.feedback_id
        student_name = feedback.name

        feedback.delete()

        try:
            send_mail(
                subject="Your SPARK College Feedback Has Been Deleted",
                message=(
                    f"Dear {student_name},\n\n"
                    "Your feedback has been deleted by the administrator.\n\n"
                    "Please visit the SPARK College Feedback System "
                    "if you would like to submit your feedback again.\n\n"
                    "Thank you,\n"
                    "SPARK College Administration"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[recipient_email],
                fail_silently=False
            )

            message = (
                "Student feedback deleted and notification email sent."
            )

        except Exception:
            message = (
                "Student feedback deleted, but notification email "
                "could not be sent."
            )

        return Response(
            {
                "message": message,
                "feedback_id": feedback_id
            },
            status=status.HTTP_200_OK
        )


# =====================================================
# PARENT FEEDBACK - INSERT + READ
# =====================================================

class ParentFeedbackListCreateView(generics.ListCreateAPIView):
    serializer_class = ParentFeedbackSerializer

    def get_permissions(self):
        return [AllowAny()]

    def get_queryset(self):
        queryset = ParentFeedback.objects.all().order_by("-submitted_at")

        if (
            self.request.user.is_authenticated
            and self.request.user.is_staff
        ):
            return queryset

        email = self.request.query_params.get(
            "email", ""
        ).strip()

        roll_number = self.request.query_params.get(
            "roll_number", ""
        ).strip()

        if not email or not roll_number:
            return ParentFeedback.objects.none()

        return queryset.filter(
            email__iexact=email,
            roll_number__iexact=roll_number
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                {
                    "message": "Parent feedback validation failed.",
                    "errors": serializer.errors
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            self.perform_create(serializer)

        except Exception:
            if ParentFeedback.objects.filter(
                roll_number=request.data.get(
                    "roll_number", ""
                ).strip(),
                email=request.data.get(
                    "email", ""
                ).strip()
            ).exists():
                return Response(
                    {
                        "message": (
                            "Parent feedback has already been submitted "
                            "for this student using this email."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            return Response(
                {
                    "message": "Unable to save parent feedback."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        headers = self.get_success_headers(serializer.data)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
            headers=headers
        )


# =====================================================
# PARENT FEEDBACK - ONE-TIME UPDATE
# =====================================================

class ParentFeedbackUpdateView(generics.UpdateAPIView):
    queryset = ParentFeedback.objects.all()
    serializer_class = ParentFeedbackSerializer
    permission_classes = [AllowAny]
    lookup_field = "feedback_id"

    def patch(self, request, *args, **kwargs):
        with transaction.atomic():

            feedback = get_object_or_404(
                ParentFeedback.objects.select_for_update(),
                feedback_id=kwargs["feedback_id"]
            )

            if (
                str(request.data.get("roll_number", "")).strip().lower()
                != feedback.roll_number.strip().lower()
                or
                str(request.data.get("email", "")).strip().lower()
                != feedback.email.strip().lower()
            ):
                return Response(
                    {"error": "Parent details do not match."},
                    status=status.HTTP_403_FORBIDDEN
                )

            if feedback.edit_used:
                return Response(
                    {
                        "error": (
                            "You have already used your one-time edit."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            allowed_fields = {
                "answers",
                "answer_scores",
                "suggestions"
            }

            update_data = {
                key: request.data[key]
                for key in allowed_fields
                if key in request.data
            }

            if not update_data:
                return Response(
                    {"error": "No update data provided."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            serializer = self.get_serializer(
                feedback,
                data=update_data,
                partial=True
            )

            serializer.is_valid(raise_exception=True)
            serializer.save(edit_used=True)

            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )


# =====================================================
# PARENT FEEDBACK - DELETE (ADMIN ONLY) + EMAIL
# =====================================================

class ParentFeedbackDeleteView(generics.DestroyAPIView):
    queryset = ParentFeedback.objects.all()
    serializer_class = ParentFeedbackSerializer
    lookup_field = "feedback_id"
    permission_classes = [IsAdminUser]

    def destroy(self, request, *args, **kwargs):
        feedback = self.get_object()

        recipient_email = feedback.email
        feedback_id = feedback.feedback_id
        parent_name = feedback.parent_name

        feedback.delete()

        try:
            send_mail(
                subject="Your SPARK College Feedback Has Been Deleted",
                message=(
                    f"Dear {parent_name},\n\n"
                    "Your feedback has been deleted by the administrator.\n\n"
                    "Please visit the SPARK College Feedback System "
                    "if you would like to submit your feedback again.\n\n"
                    "Thank you,\n"
                    "SPARK College Administration"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[recipient_email],
                fail_silently=False
            )

            message = (
                "Parent feedback deleted and notification email sent."
            )

        except Exception:
            message = (
                "Parent feedback deleted, but notification email "
                "could not be sent."
            )

        return Response(
            {
                "message": message,
                "feedback_id": feedback_id
            },
            status=status.HTTP_200_OK
        )


# =====================================================
# PUBLIC API - GET ACTIVE STUDENT / PARENT FORM
# =====================================================

class ActiveFeedbackFormView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, form_type):
        if not validate_form_type(form_type):
            return Response(
                {"message": "Invalid form type."},
                status=status.HTTP_400_BAD_REQUEST
            )

        form = FeedbackForm.objects.filter(
            form_type=form_type,
            is_active=True
        ).first()

        if not form or form.current_version == 0:
            return Response(
                {
                    "form_type": form_type,
                    "version": 0,
                    "questions": [],
                    "message": "No published form is available."
                },
                status=status.HTTP_200_OK
            )

        version = FeedbackFormVersion.objects.filter(
            form=form,
            version=form.current_version
        ).first()

        if not version:
            return Response(
                {"message": "Published form version not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response({
            "form_type": form_type,
            "version": version.version,
            "questions": version.questions
        })


# =====================================================
# ADMIN API - GET FORM VERSION HISTORY
# =====================================================

class FeedbackFormVersionListCreateView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def get(self, request, form_type):
        require_superuser(request)

        if not validate_form_type(form_type):
            return Response(
                {"message": "Invalid form type."},
                status=status.HTTP_400_BAD_REQUEST
            )

        form = FeedbackForm.objects.filter(
            form_type=form_type
        ).first()

        if not form:
            return Response({
                "form_type": form_type,
                "current_version": 0,
                "versions": []
            })

        versions = form.versions.all()

        return Response({
            "form_type": form_type,
            "current_version": form.current_version,
            "is_active": form.is_active,
            "versions": [
                {
                    "version": item.version,
                    "questions": item.questions,
                    "created_at": item.created_at,
                    "created_by": (
                        item.created_by.username
                        if item.created_by else None
                    )
                }
                for item in versions
            ]
        })

    def post(self, request, form_type):
        require_superuser(request)

        if not validate_form_type(form_type):
            return Response(
                {"message": "Invalid form type."},
                status=status.HTTP_400_BAD_REQUEST
            )

        questions = request.data.get("questions")

        if not isinstance(questions, list) or not questions:
            return Response(
                {
                    "message": (
                        "A non-empty questions list is required."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(questions) > 100:
            return Response(
                {
                    "message": (
                        "A form cannot contain more than 100 questions."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        with transaction.atomic():
            form, _ = FeedbackForm.objects.get_or_create(
                form_type=form_type
            )

            form = FeedbackForm.objects.select_for_update().get(
                pk=form.pk
            )

            latest_version = form.versions.order_by(
                "-version"
            ).first()

            next_version = (
                latest_version.version + 1
                if latest_version else 1
            )

            new_version = FeedbackFormVersion.objects.create(
                form=form,
                version=next_version,
                questions=questions,
                created_by=request.user
            )

            form.current_version = next_version
            form.is_active = True

            form.save(
                update_fields=[
                    "current_version",
                    "is_active",
                    "updated_at"
                ]
            )

        return Response(
            {
                "message": "New feedback form version published.",
                "form_type": form_type,
                "version": new_version.version,
                "questions": new_version.questions
            },
            status=status.HTTP_201_CREATED
        )


# =====================================================
# ADMIN API - ACTIVATE / DEACTIVATE FORM
# =====================================================

class FeedbackFormStatusView(APIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    def patch(self, request, form_type):
        require_superuser(request)

        if not validate_form_type(form_type):
            return Response(
                {"message": "Invalid form type."},
                status=status.HTTP_400_BAD_REQUEST
            )

        is_active = request.data.get("is_active")

        if not isinstance(is_active, bool):
            return Response(
                {
                    "message": (
                        "is_active must be true or false."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        form = FeedbackForm.objects.filter(
            form_type=form_type
        ).first()

        if not form:
            return Response(
                {"message": "Form not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        form.is_active = is_active

        form.save(
            update_fields=["is_active", "updated_at"]
        )

        return Response({
            "message": "Form status updated.",
            "form_type": form_type,
            "is_active": form.is_active
        })
