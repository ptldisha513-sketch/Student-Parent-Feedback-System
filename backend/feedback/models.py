
from django.db import models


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

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['roll_number', 'email', 'semester'],
                name='unique_student_feedback_per_semester'
            )
        ]

    def __str__(self):
        return f"{self.name} - {self.roll_number}"

