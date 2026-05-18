from rest_framework import serializers
from .models import Venue, Slot, Booking


class SlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = Slot
        fields = '__all__'




class VenueSerializer(serializers.ModelSerializer):
    slots = SlotSerializer(many=True, read_only=True)


    class Meta:
        model = Venue
        fields = '__all__'




class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'
