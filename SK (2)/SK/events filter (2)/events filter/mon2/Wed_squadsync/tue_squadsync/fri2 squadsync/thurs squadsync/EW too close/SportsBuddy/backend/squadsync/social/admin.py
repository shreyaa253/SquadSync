from django.contrib import admin
from .models import Rating, Feedback, Buddy


class RatingAdmin(admin.ModelAdmin):
    list_display = ('from_user', 'to_user', 'rating')


admin.site.register(Rating, RatingAdmin)


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):

    list_display = ("sender", "receiver", "message")
    search_fields = ("sender__username", "receiver__username")


@admin.register(Buddy)
class BuddyAdmin(admin.ModelAdmin):

    list_display = ("follower", "following")
    search_fields = ("follower__username", "following__username")