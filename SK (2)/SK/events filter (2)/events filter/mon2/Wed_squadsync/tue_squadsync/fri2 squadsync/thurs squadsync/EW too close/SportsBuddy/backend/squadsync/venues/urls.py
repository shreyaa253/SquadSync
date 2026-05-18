from django.urls import path
from . import views


urlpatterns = [
    path('create/', views.create_venue),
    path('', views.get_venues),
    path('<int:id>/', views.get_venue),
    path('book/', views.book_venue),
    path('venues/<int:venue_id>/slots/', views.get_slots),
]
