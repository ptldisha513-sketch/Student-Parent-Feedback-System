
from django.db import models
from django.conf import settings


class CollegeProfile(models.Model):
    college_name = models.CharField(max_length=200, default="SPARK COLLEGE")
    logo = models.ImageField(upload_to="college/", blank=True, null=True)
    logo_url = models.CharField(max_length=500, blank=True, default="")
    address = models.TextField(blank=True, default="")
    pincode = models.CharField(max_length=10, blank=True, default="")
    email = models.EmailField(blank=True, default="")
    contact_number = models.CharField(max_length=20, blank=True, default="")
    website = models.URLField(blank=True, default="")
    campus_photo = models.CharField(max_length=500, blank=True, default="")
    tagline = models.CharField(max_length=250, default="LEARN • GROW • EXCEL")
    facilities = models.JSONField(default=list, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "College Profile"
        verbose_name_plural = "College Profile"

    def __str__(self):
        return self.college_name

    @classmethod
    def get_profile(cls):
        profile, _ = cls.objects.get_or_create(pk=1)
        return profile


class AdminPasswordResetOTP(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="admin_password_reset_otps"
    )
    otp_hash = models.CharField(max_length=256)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    attempts = models.PositiveSmallIntegerField(default=0)
    used = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Admin password reset - {self.user.username}"


class StudentAccount(models.Model):
    roll_number = models.CharField(max_length=50, unique=True)
    email = models.EmailField()
    semester = models.PositiveSmallIntegerField()
    password = models.CharField(max_length=128)
    email_verified = models.BooleanField(default=False)

    # Student must set a new password on first login.
    must_change_password = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Student - {self.roll_number}"


class ParentAccount(models.Model):
    email = models.EmailField()
    roll_number = models.CharField(max_length=50)
    contact_number = models.CharField(max_length=10)
    password = models.CharField(max_length=128)
    email_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["email", "roll_number"],
                name="unique_parent_account_per_student"
            )
        ]

    def __str__(self):
        return f"Parent - {self.email} ({self.roll_number})"


class StudentParentOTP(models.Model):
    PURPOSE_CHOICES = [
        ("student_register", "Student Registration"),
        ("parent_register", "Parent Registration"),
        ("student_reset", "Student Password Reset"),
        ("parent_reset", "Parent Password Reset"),
    ]

    email = models.EmailField()
    roll_number = models.CharField(max_length=50)
    purpose = models.CharField(max_length=30, choices=PURPOSE_CHOICES)
    otp_hash = models.CharField(max_length=256)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    attempts = models.PositiveSmallIntegerField(default=0)
    used = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.purpose} - {self.email}"
