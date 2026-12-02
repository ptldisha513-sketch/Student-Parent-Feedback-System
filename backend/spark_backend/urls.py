"""
URL configuration for spark_backend project.
"""

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/student-feedback/', include('feedback.urls')),
]
