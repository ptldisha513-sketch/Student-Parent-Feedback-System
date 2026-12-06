
from django.urls import path

from .views import (
    csrf_token_view,

    # Admin
    admin_login_view,
    admin_forgot_password_view,
    admin_reset_password_view,

    # College
    college_profile_view,
    update_college_profile_view,

    # Student
    student_login_view,
    student_set_initial_password_view,

    # Parent
    parent_login_view,
)

urlpatterns = [
    # CSRF
    path("csrf/", csrf_token_view, name="csrf"),

    # Admin
    path("admin-login/", admin_login_view, name="admin-login"),
    path(
        "admin-forgot-password/",
        admin_forgot_password_view,
        name="admin-forgot-password",
    ),
    path(
        "admin-reset-password/",
        admin_reset_password_view,
        name="admin-reset-password",
    ),

    # College
    path(
        "college-profile/",
        college_profile_view,
        name="college-profile",
    ),
    path(
        "college-profile/update/",
        update_college_profile_view,
        name="college-profile-update",
    ),

    # Student
    path(
        "student/login/",
        student_login_view,
        name="student-login",
    ),
    path(
        "student/set-initial-password/",
        student_set_initial_password_view,
        name="student-set-initial-password",
    ),

    # Parent - Automatic account creation during login
    path(
        "parent/login/",
        parent_login_view,
        name="parent-login",
    ),
]
