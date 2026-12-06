
from django.contrib import admin
from .models import StudentFeedback


@admin.register(StudentFeedback)
class StudentFeedbackAdmin(admin.ModelAdmin):
    list_display = (
        'feedback_id',
        'name',
        'roll_number',
        'email',
        'department',
        'semester',
        'submitted_at',
    )

    search_fields = (
        'name',
        'roll_number',
        'email',
    )

    list_filter = (
        'department',
        'semester',
    )

    ordering = ('-submitted_at',)
