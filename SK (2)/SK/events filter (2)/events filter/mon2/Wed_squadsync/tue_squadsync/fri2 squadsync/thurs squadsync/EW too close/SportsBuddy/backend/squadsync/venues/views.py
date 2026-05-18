from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Venue, Slot, Booking
from .serializers import VenueSerializer, BookingSerializer


@api_view(['POST'])
def create_venue(request):


    data = request.data.copy()


    serializer = VenueSerializer(data=data)


    if serializer.is_valid():
        venue = serializer.save()
        slots = request.data.getlist("slots")


        for s in slots:
            Slot.objects.create(venue=venue, time=s)


        return Response({"success": True,"id": venue.id })


    print(serializer.errors)  
    return Response(serializer.errors)


# GET ALL VENUES
@api_view(['GET'])
def get_venues(request):
    venues = Venue.objects.all()
    serializer = VenueSerializer(venues, many=True)
    return Response(serializer.data)




# GET SINGLE VENUE
@api_view(['GET'])
def get_venue(request, id):
    venue = Venue.objects.get(id=id)
    serializer = VenueSerializer(venue)
    return Response(serializer.data)




# BOOK VENUE
@api_view(['POST'])
def book_venue(request):
    serializer = BookingSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()


        # mark slot booked
        Slot.objects.filter(
            venue_id=request.data['venue'],
            time=request.data['slot']
        ).update(is_booked=True)


        return Response({"success": True})


    return Response(serializer.errors)








@api_view(['GET'])
def get_slots(request, venue_id):
    date = request.GET.get("date")


    slots = ["6-7 AM", "7-8 AM", "5-6 PM", "6-7 PM", "7-8 PM"]


    data = []


    for slot in slots:
        exists = Booking.objects.filter(
            venue_id=venue_id,
            date=date,
            slot=slot
        ).exists()


        data.append({
            "slot": slot,
            "is_full": exists
        })


    return Response(data)


