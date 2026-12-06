
from django.urls import path

from .views import (
    StudentFeedbackListCreateView,
    StudentFeedbackUpdateView,
    StudentFeedbackDeleteView,

    ParentFeedbackListCreateView,
    ParentFeedbackUpdateView,
    ParentFeedbackDeleteView,

    ActiveFeedbackFormView,
    FeedbackFormVersionListCreateView,
    FeedbackFormStatusView,
)


urlpatterns = [

    # ---------------------------------------------
    # STUDENT FEEDBACK
    # ---------------------------------------------

    path(
        "",
        StudentFeedbackListCreateView.as_view(),
        name="student-feedback-list-create"
    ),

    path(
        "<str:feedback_id>/edit/",
        StudentFeedbackUpdateView.as_view(),
        name="student-feedback-update"
    ),

    path(
        "<str:feedback_id>/delete/",
        StudentFeedbackDeleteView.as_view(),
        name="student-feedback-delete"
    ),

    # ---------------------------------------------
    # PARENT FEEDBACK
    # ---------------------------------------------

    path(
        "parent/",
        ParentFeedbackListCreateView.as_view(),
        name="parent-feedback-list-create"
    ),

    path(
        "parent/<str:feedback_id>/edit/",
        ParentFeedbackUpdateView.as_view(),
        name="parent-feedback-update"
    ),

    path(
        "parent/<str:feedback_id>/delete/",
        ParentFeedbackDeleteView.as_view(),
        name="parent-feedback-delete"
    ),

    # ---------------------------------------------
    # PUBLIC ACTIVE FEEDBACK FORMS
    # ---------------------------------------------

    path(
        "forms/<str:form_type>/active/",
        ActiveFeedbackFormView.as_view(),
        name="active-feedback-form"
    ),

    # ---------------------------------------------
    # ADMIN FORM VERSION HISTORY + PUBLISH
    # ---------------------------------------------

    path(
        "forms/<str:form_type>/versions/",
        FeedbackFormVersionListCreateView.as_view(),
        name="feedback-form-versions"
    ),

    # ---------------------------------------------
    # ADMIN FORM ACTIVATE / DEACTIVATE
    # ---------------------------------------------

    path(
        "forms/<str:form_type>/status/",
        FeedbackFormStatusView.as_view(),
        name="feedback-form-status"
    ),
]
