from rest_framework import serializers
from django.contrib.auth.models import User
from .models import EventParticipant, Profile, Event, EmailOTP

class RegisterSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ['username', 'email', 'password']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user

class EmailOTPSerializer(serializers.Serializer):
    """Serializer for OTP request"""
    email = serializers.EmailField()
    
    def validate_email(self, value):
        # Basic email validation is handled in the service
        return value

class OTPVerifySerializer(serializers.Serializer):
    """Serializer for OTP verification"""
    email = serializers.EmailField()
    otp = serializers.CharField(max_length=6, min_length=6)
    username = serializers.CharField(max_length=150)
    email_confirm = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    
    def validate_email(self, value):
        return value
    
    def validate_otp(self, value):
        if not value.isdigit():
            raise serializers.ValidationError("OTP must contain only digits")
        return value
    
class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = Profile
        fields = "__all__"


# class EventSerializer(serializers.ModelSerializer):

#     creator = serializers.CharField(source="creator.username")

#     class Meta:
#         model = Event
#         fields = "__all__"
# class EventSerializer(serializers.ModelSerializer):

#     creator = serializers.CharField(source="creator.username")
#     participants = serializers.SerializerMethodField()

#     class Meta:
#         model = Event
#         fields = "__all__"

#     def get_participants(self,obj):

#         participants = EventParticipant.objects.filter(event=obj)

#         return [
#             {
#                 "username":p.user.username,
#                 "profile":p.user.profile.profile_image.url if p.user.profile.profile_image else None
#             }

#             for p in participants
#         ]
        










class EventSerializer(serializers.ModelSerializer):

    participant_profiles = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = "__all__"

    def get_participant_profiles(self, obj):

        participants = EventParticipant.objects.filter(event=obj)

        return [
            {
                "username": p.user.username,
                "profile_pic": p.user.profile.profile_image.url if p.user.profile.profile_image else None
            }
            for p in participants
        ]