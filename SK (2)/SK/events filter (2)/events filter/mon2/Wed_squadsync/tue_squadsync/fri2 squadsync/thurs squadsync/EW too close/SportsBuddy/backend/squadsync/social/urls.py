from django.urls import path
from . import views

urlpatterns = [

    path("rate/", views.rate_player),
    path("feedback/", views.send_feedback),
    path("follow/", views.follow_player),
    path("follow/", views.add_buddy),
    path("player-rating/<str:username>/", views.player_rating),
    # path('rate-user/', views.give_rating),

]