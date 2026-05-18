from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta

class EmailOTP(models.Model):
    """Store email and OTP for verification during registration"""
    email = models.EmailField(unique=True)
    otp = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    is_verified = models.BooleanField(default=False)
    
    def is_expired(self):
        return timezone.now() > self.expires_at
    
    def save(self, *args, **kwargs):
        if not self.expires_at:
            self.expires_at = timezone.now() + timedelta(minutes=10)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return f"OTP for {self.email}"

class Profile(models.Model):

    user = models.OneToOneField(User, on_delete=models.CASCADE)

    full_name = models.CharField(max_length=100)
    sport = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    age = models.IntegerField()
    phone = models.CharField(max_length=15, unique=True, null=True, blank=True)

    profile_image = models.ImageField(upload_to="profiles/", null=True, blank=True)
    

    def __str__(self):
        return self.full_name
    
class Connection(models.Model):

    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name="sent_requests")
    receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name="received_requests")

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.sender.username} -> {self.receiver.username}"
    

# class Message(models.Model):

#     sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name="sent_messages")
#     receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name="received_messages")

#     message = models.TextField()

#     timestamp = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"{self.sender} -> {self.receiver}"


class Message(models.Model):

    sender = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="messages_sent"
    )

    receiver = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="messages_received"
    )

    message = models.TextField()

    timestamp = models.DateTimeField(auto_now_add=True)

    seen = models.BooleanField(default=False)

class BlockUser(models.Model):

    blocker = models.ForeignKey(User, on_delete=models.CASCADE, related_name="blocking")
    blocked = models.ForeignKey(User, on_delete=models.CASCADE, related_name="blocked_by")

    created_at = models.DateTimeField(auto_now_add=True)


class ReportUser(models.Model):

    reporter = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="reports_sent"
    )

    reported = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="reports_received"
    )

    reason = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.reporter} reported {self.reported}"
    

# class Event(models.Model):

#     creator = models.ForeignKey(
#         User,
#         on_delete=models.CASCADE,
#         related_name="created_events"
#     )

#     name = models.CharField(max_length=200)

#     date = models.DateField()

#     location = models.CharField(max_length=200)

#     details = models.TextField(blank=True, null=True)

#     created_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return self.name


# class Event(models.Model):
#     creator = models.ForeignKey(User, on_delete=models.CASCADE)
#     name = models.CharField(max_length=200)
#     sport = models.CharField(max_length=100, default="Cricket")
#     date = models.DateField()
#     time = models.TimeField(null=True, blank=True)
#     location = models.CharField(max_length=200)
#     price = models.IntegerField(default=0)
#     capacity = models.IntegerField(default=10)
#     skill_level = models.CharField(max_length=100, default="Beginner")
#     description = models.TextField(blank=True)
#     equipment = models.CharField(max_length=200, blank=True)
#     contact = models.CharField(max_length=100, default="N/A")
#     created_at = models.DateTimeField(auto_now_add=True)
#     participants = models.ManyToManyField(User, blank=True)

class Event(models.Model):

    creator = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="created_events"
    )
    name = models.CharField(max_length=200)
    sport = models.CharField(max_length=100, default="Cricket")
    date = models.DateField()
    time = models.TimeField(null=True, blank=True)
    location = models.CharField(max_length=200)
    price = models.IntegerField(default=0)
    capacity = models.IntegerField(default=10)
    skill_level = models.CharField(max_length=100, default="Beginner")
    description = models.TextField(blank=True)
    equipment = models.CharField(max_length=200, blank=True)
    contact = models.CharField(max_length=100, default="N/A")
    created_at = models.DateTimeField(auto_now_add=True)
    participants = models.ManyToManyField(
        User,
        blank=True,
        related_name="joined_events"
    )
    is_closed = models.BooleanField(default=False)
    
    def __str__(self):
        return self.name
    

    
class PlayerStats(models.Model):

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    rating = models.FloatField(default=0)
    feedback_count = models.IntegerField(default=0)
    matches_played = models.IntegerField(default=0)
    wins = models.IntegerField(default=0)
    losses = models.IntegerField(default=0)
    favorite_sport = models.CharField(max_length=100, blank=True)
    def __str__(self):
        return self.user.username
    
class EventParticipant(models.Model):

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    event = models.ForeignKey(Event, on_delete=models.CASCADE)
    joined_at = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return f"{self.user.username} joined {self.event.name}"
    
class Notification(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="notifications"
    )
    sender = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="sent_notifications",
        null=True,
        blank=True
    )
    message = models.CharField(max_length=255)
    type = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)
    def __str__(self):
        return f"{self.message}"