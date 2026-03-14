from django.urls import path
from .views import book_taxi

urlpatterns = [
    path('book/', book_taxi),
]