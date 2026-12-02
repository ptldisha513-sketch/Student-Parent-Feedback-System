
from rest_framework import generics
from .models import StudentFeedback
from .Serializers import StudentFeedbackSerializer


class StudentFeedbackListCreateView(generics.ListCreateAPIView):
    queryset = StudentFeedback.objects.all()
    serializer_class = StudentFeedbackSerializer
