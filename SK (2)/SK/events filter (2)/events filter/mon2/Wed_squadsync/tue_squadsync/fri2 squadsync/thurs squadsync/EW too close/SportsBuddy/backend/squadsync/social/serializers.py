from rest_framework import serializers
from .models import Rating, Feedback, Buddy

class RatingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Rating
        fields = '__all__'


class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feedback
        fields = '__all__'


class BuddySerializer(serializers.ModelSerializer):
    class Meta:
        model = Buddy
        fields = '__all__'