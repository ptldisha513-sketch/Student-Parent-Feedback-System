
from django.db import models, transaction


class StudentFeedbackIDSequence(models.Model):
    """Generates unique sequential student feedback numbers."""
    created_at = models.DateTimeField(auto_now_add=True)


class ParentFeedbackIDSequence(models.Model):
    """Generates unique sequential parent feedback numbers."""
    created_at = models.DateTimeField(auto_now_add=True)


class StudentFeedback(models.Model):
    feedback_id = models.CharField(max_length=40, unique=True)

    name = models.CharField(max_length=150)
    roll_number = models.CharField(max_length=50)
    email = models.EmailField()
    department = models.CharField(max_length=150)
    semester = models.PositiveSmallIntegerField()

    questions = models.JSONField(default=list)
    question_snapshot = models.JSONField(default=list)
    answers = models.JSONField(default=dict)
    answer_scores = models.JSONField(default=dict)

    suggestions = models.TextField(blank=True)
    submitted_at = models.DateTimeField()
    form_version = models.PositiveIntegerField(default=1)

    edit_used = models.BooleanField(default=False)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['roll_number', 'email', 'semester'],
                name='unique_student_feedback_per_semester'
            )
        ]

    def save(self, *args, **kwargs):
        if not self.feedback_id:
            with transaction.atomic():
                sequence = StudentFeedbackIDSequence.objects.create()
                self.feedback_id = f"SPARK-FB-{sequence.pk:04d}"
                super().save(*args, **kwargs)
        else:
            super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} - {self.roll_number}"


class ParentFeedback(models.Model):
    feedback_id = models.CharField(max_length=40, unique=True)

    parent_name = models.CharField(max_length=150)
    email = models.EmailField()
    contact_number = models.CharField(max_length=10)
    roll_number = models.CharField(max_length=50)

    department = models.CharField(
        max_length=150,
        blank=True,
        default=""
    )

    semester = models.CharField(max_length=20)
    relationship = models.CharField(max_length=20)
    language = models.CharField(max_length=20, default="English")

    questions = models.JSONField(default=list)
    question_snapshot = models.JSONField(default=list)
    answers = models.JSONField(default=dict)
    answer_scores = models.JSONField(default=dict)

    suggestions = models.TextField(blank=True)
    submitted_at = models.DateTimeField()
    form_version = models.PositiveIntegerField(default=1)

    edit_used = models.BooleanField(default=False)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['roll_number', 'email'],
                name='unique_parent_feedback_per_student'
            )
        ]

    def save(self, *args, **kwargs):
        if not self.feedback_id:
            with transaction.atomic():
                sequence = ParentFeedbackIDSequence.objects.create()
                self.feedback_id = f"SPARK-PF-{sequence.pk:04d}"
                super().save(*args, **kwargs)
        else:
            super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.parent_name} - {self.roll_number}"


# --------------------------------------------------
# FEEDBACK FORM MANAGEMENT
# --------------------------------------------------

class FeedbackForm(models.Model):
    STUDENT = "student"
    PARENT = "parent"

    FORM_TYPES = [
        (STUDENT, "Student Feedback"),
        (PARENT, "Parent Feedback"),
    ]

    form_type = models.CharField(
        max_length=20,
        choices=FORM_TYPES,
        unique=True
    )

    current_version = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.get_form_type_display()} Form"


class FeedbackFormVersion(models.Model):
    form = models.ForeignKey(
        FeedbackForm,
        on_delete=models.PROTECT,
        related_name="versions"
    )

    version = models.PositiveIntegerField()

    # Complete question configuration for this version.
    # Previous versions must not be edited after publication.
    questions = models.JSONField(default=list)

    created_at = models.DateTimeField(auto_now_add=True)
    created_by = models.ForeignKey(
        "auth.User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_feedback_form_versions"
    )

    class Meta:
        ordering = ["-version"]
        constraints = [
            models.UniqueConstraint(
                fields=["form", "version"],
                name="unique_feedback_form_version"
            )
        ]

    def __str__(self):
        return f"{self.form.form_type} - Version {self.version}"
