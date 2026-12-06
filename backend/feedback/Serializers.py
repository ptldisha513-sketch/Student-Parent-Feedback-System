
from rest_framework import serializers
from .models import StudentFeedback, ParentFeedback


class StudentFeedbackSerializer(serializers.ModelSerializer):
    feedback_id = serializers.CharField(read_only=True)

    class Meta:
        model = StudentFeedback
        fields = '__all__'


class ParentFeedbackSerializer(serializers.ModelSerializer):
    feedback_id = serializers.CharField(read_only=True)

    class Meta:
        model = ParentFeedback
        fields = '__all__'

    def create(self, validated_data):
        roll_number = validated_data.get('roll_number', '').strip()

        # Find the student's department using their roll number.
        student = (
            StudentFeedback.objects
            .filter(roll_number__iexact=roll_number)
            .order_by('-submitted_at')
            .first()
        )

        if student:
            validated_data['department'] = student.department
        else:
            validated_data['department'] = ''

        return super().create(validated_data)
