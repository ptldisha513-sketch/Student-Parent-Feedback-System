from django.urls import path
from .views import StudentFeedbackListCreateView

urlpatterns = [
    path('', StudentFeedbackListCreateView.as_view(), name='student-feedback-list-create'),
]