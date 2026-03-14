from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Booking
from .serializers import BookingSerializer


@api_view(['POST'])
def book_taxi(request):

    serializer = BookingSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Booking Successful"})

    return Response(serializer.errors)