from django.contrib import admin
from .models import Profile, Event, Notification, Message, Connection, BlockUser, ReportUser, PlayerStats, EventParticipant

admin.site.register(Profile)
admin.site.register(Event)
admin.site.register(Notification)
admin.site.register(Message)
admin.site.register(Connection)
admin.site.register(BlockUser)
admin.site.register(ReportUser)
admin.site.register(PlayerStats)


