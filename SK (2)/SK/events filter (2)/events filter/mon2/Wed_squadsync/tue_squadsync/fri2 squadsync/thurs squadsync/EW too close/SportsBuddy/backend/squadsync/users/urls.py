from django.urls import path
from . import views

urlpatterns = [
    # OTP Verification endpoints
    path('request-otp/', views.request_otp),
    path('verify-otp/', views.verify_otp),
    path('get-test-otp/', views.get_test_otp),  # Development only - Get OTP for testing
    
    # Existing endpoints
    path('register/', views.register_user),
    path('login/', views.login_user),
    path('profile/<str:username>/', views.get_profile),
    path('find-buddies/', views.find_buddies),
    path('logout/', views.logout_user),
    path('view-profile/<str:username>/', views.view_profile),
    path('connect/', views.connect_buddy),
    path('create-profile/', views.create_profile),
    path('check-profile/<str:username>/', views.check_profile),
    path("chat-history/<str:user1>/<str:user2>/", views.chat_history),
    path("block-user/", views.block_user),
    path("unblock-user/", views.unblock_user),
    path("check-block-status/<str:user1>/<str:user2>/", views.check_block_status),
    path("report-user/", views.report_user),
    path("send-message/", views.send_message),
    path("typing/", views.typing_status),
    path("check-typing/<str:sender>/<str:receiver>/", views.check_typing),  
    path("create-event/", views.create_event),
    path("events/", views.get_events),
    path("delete-event/<int:id>/", views.delete_event),
    path("dashboard/<str:username>/", views.dashboard_stats),
    path("view-profile/<str:username>/", views.view_profile),
    path("join-event/", views.join_event),
    path("event/<int:event_id>/", views.get_event),
    path("notifications/<str:username>/", views.get_notifications),
    path("mark-notifications-read/", views.mark_notifications_read),
    
]