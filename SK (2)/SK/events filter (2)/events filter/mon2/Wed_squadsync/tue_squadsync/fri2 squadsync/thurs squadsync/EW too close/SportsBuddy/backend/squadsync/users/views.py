import json
from django.db.models import Avg
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.http import JsonResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from social.models import Rating
from .models import BlockUser, EventParticipant, PlayerStats, Profile, Connection, ReportUser, Event, Message, Notification, EmailOTP
from social.models import Rating, Feedback
from .serializers import RegisterSerializer, ProfileSerializer, EventSerializer, EmailOTPSerializer, OTPVerifySerializer
from django.views.decorators.csrf import csrf_exempt
from .email_service import EmailService
from django.utils import timezone
import logging

logger = logging.getLogger(__name__)

@api_view(['POST'])
def request_otp(request):
    """
    Request OTP for email verification
    """
    email_raw = request.data.get('email', '').strip()
    
    if not email_raw:
        return Response({
            "success": False,
            "message": "Email is required"
        }, status=400)
    
    try:
        # Validate email format
        if not EmailService.validate_email(email_raw):
            return Response({
                "success": False,
                "message": "Please enter a valid email address"
            }, status=400)
        
        logger.info(f"Requesting OTP for email: {email_raw}")
        
        # Generate OTP
        otp = EmailService.generate_otp()
        logger.info(f"Generated OTP: {otp} for email: {email_raw}")
        
        # Delete existing OTP for this email if any
        EmailOTP.objects.filter(email=email_raw).delete()
        
        # Create new OTP record
        email_otp = EmailOTP.objects.create(
            email=email_raw,
            otp=otp
        )
        logger.info(f"Created EmailOTP record for: {email_raw}")
        
        # Send OTP via Email
        email_result = EmailService.send_otp(email_raw, otp)
        logger.info(f"Email Result: {email_result}")
        
        if email_result['status'] == 'success':
            return Response({
                "success": True,
                "message": "OTP sent successfully to your email",
                "email": email_raw
            }, status=200)
        else:
            # Delete the OTP record if email failed
            email_otp.delete()
            logger.error(f"Email send failed: {email_result}")
            return Response({
                "success": False,
                "message": email_result['message']
            }, status=400)
            
    except Exception as e:
        logger.error(f"Error in request_otp: {str(e)}", exc_info=True)
        return Response({
            "success": False,
            "message": f"Server error: {str(e)}"
        }, status=500)



@api_view(['POST'])
def verify_otp(request):
    """
    Verify OTP and create user account if OTP is valid
    """
    email_raw = request.data.get('email', '').strip()
    otp = request.data.get('otp', '').strip()
    username = request.data.get('username', '').strip()
    email = request.data.get('email', '').strip()
    password = request.data.get('password', '')
    
    # Validate required fields
    if not all([email_raw, otp, username, email, password]):
        return Response({
            "success": False,
            "message": "All fields are required"
        }, status=400)
    
    if len(otp) != 6 or not otp.isdigit():
        return Response({
            "success": False,
            "message": "OTP must be 6 digits"
        }, status=400)
    
    try:
        # Validate email format
        if not EmailService.validate_email(email_raw):
            return Response({
                "success": False,
                "message": "Please enter a valid email address"
            }, status=400)
        
        logger.info(f"Verifying OTP for email: {email_raw}")
        
        # Find EmailOTP record
        try:
            email_otp = EmailOTP.objects.get(email=email_raw)
        except EmailOTP.DoesNotExist:
            logger.error(f"No OTP record found for email: {email_raw}")
            return Response({
                "success": False,
                "message": "No OTP request found for this email. Please request OTP first."
            }, status=400)
        
        # Check if OTP is expired
        if email_otp.is_expired():
            email_otp.delete()
            logger.warning(f"OTP expired for email: {email_raw}")
            return Response({
                "success": False,
                "message": "OTP has expired. Please request a new one."
            }, status=400)
        
        # Verify OTP
        if email_otp.otp != otp:
            logger.warning(f"Invalid OTP attempt for email: {email_raw}")
            return Response({
                "success": False,
                "message": "Invalid OTP. Please try again."
            }, status=400)
        
        # Check if username already exists
        if User.objects.filter(username=username).exists():
            logger.warning(f"Username already exists: {username}")
            return Response({
                "success": False,
                "message": "Username already exists. Please choose a different username."
            }, status=400)
        
        # Check if email already exists
        if User.objects.filter(email=email).exists():
            logger.warning(f"Email already registered: {email}")
            return Response({
                "success": False,
                "message": "Email already registered. Please use a different email or login."
            }, status=400)
        
        # Create user
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )
        logger.info(f"User created successfully: {username}")
        
        # Mark OTP as verified
        email_otp.is_verified = True
        email_otp.save()
        logger.info(f"OTP marked as verified for email: {email_raw}")
        
        return Response({
            "success": True,
            "message": "Registration successful! Your email has been verified.",
            "username": username
        }, status=200)
        
    except Exception as e:
        logger.error(f"Error in verify_otp: {str(e)}", exc_info=True)
        return Response({
            "success": False,
            "message": f"Server error: {str(e)}"
        }, status=500)


@api_view(['GET'])
def get_test_otp(request):
    """
    DEVELOPMENT ONLY: Get the OTP for a phone number for testing
    Usage: /api/get-test-otp/?phone=9876543210
    """
    phone_raw = request.query_params.get('phone', '').strip()
    
    if not phone_raw:
        return Response({
            "error": "phone parameter is required"
        }, status=400)
    
    try:
        from .sms_service import SMSService
        phone = SMSService.normalize_phone(phone_raw)
        
        try:
            phone_otp = PhoneOTP.objects.get(phone=phone)
            return Response({
                "phone": phone,
                "otp": phone_otp.otp,
                "created_at": phone_otp.created_at,
                "expires_at": phone_otp.expires_at,
                "is_expired": phone_otp.is_expired(),
                "is_verified": phone_otp.is_verified,
                "message": "⚠️ DEVELOPMENT ONLY - This endpoint should not exist in production!"
            })
        except PhoneOTP.DoesNotExist:
            return Response({
                "error": "No OTP found for this phone number",
                "phone": phone
            }, status=404)
    except ValueError as ve:
        return Response({
            "error": str(ve)
        }, status=400)


@api_view(['POST'])
def register_user(request):

    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "User registered successfully"})

    return Response(serializer.errors)

@api_view(['POST'])
def login_user(request):

    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)

    if user is not None:
        return Response({
            "success": True,
            "message": "Login successful",
            "username": user.username
        })

    return Response({
        "success": False,
        "message": "Invalid username or password"
    })


@api_view(['POST'])
def logout_user(request):

    return Response({
        "success": True,
        "message": "Logged out successfully"
    })

@api_view(['POST'])
def create_profile(request):

    username = request.data.get("username")

    try:

        user = User.objects.get(username=username)

        # 🔒 Check if profile already exists
        if Profile.objects.filter(user=user).exists():
            return Response({
                "success": False,
                "message": "Profile already exists"
            })

        profile = Profile.objects.create(
            user=user,
            full_name=request.data.get("full_name"),
            sport=request.data.get("sport"),
            city=request.data.get("city"),
            age=request.data.get("age"),
            profile_image=request.FILES.get("profile_image")
        )

        return Response({"success": True})

    except User.DoesNotExist:

        return Response({
            "success": False,
            "message": "User not found"
        })
    # If profile already exists → update it
    if not created:

        profile.full_name = request.data.get("full_name")
        profile.sport = request.data.get("sport")
        profile.city = request.data.get("city")
        profile.age = request.data.get("age")

        if request.FILES.get("profile_image"):
            profile.profile_image = request.FILES.get("profile_image")

        profile.save()

    return Response({
        "success": True,
        "message": "Profile saved successfully"
    })

@api_view(['GET'])
def check_profile(request, username):

    try:

        user = User.objects.get(username=username)

        if Profile.objects.filter(user=user).exists():

            return Response({"hasProfile": True})

        else:

            return Response({"hasProfile": False})

    except:

        return Response({"hasProfile": False})

@api_view(['GET', 'PUT'])
def get_profile(request, username):

    try:
        user = User.objects.get(username=username)
        profile = Profile.objects.get(user=user)

        if request.method == 'GET':
            return Response({
                "full_name": profile.full_name,
                "sport": profile.sport,
                "city": profile.city,
                "age": profile.age,
                "profile_image": profile.profile_image.url if profile.profile_image else None
            })

        elif request.method == 'PUT':
            # Update profile fields
            profile.full_name = request.data.get("full_name", profile.full_name)
            profile.sport = request.data.get("sport", profile.sport)
            profile.city = request.data.get("city", profile.city)
            profile.age = request.data.get("age", profile.age)

            # Handle profile image if provided
            if request.FILES.get("profile_image"):
                profile.profile_image = request.FILES.get("profile_image")

            profile.save()

            return Response({
                "success": True,
                "message": "Profile updated successfully",
                "full_name": profile.full_name,
                "sport": profile.sport,
                "city": profile.city,
                "age": profile.age,
                "profile_image": profile.profile_image.url if profile.profile_image else None
            })

    except Profile.DoesNotExist:
        return Response({"error": "Profile not found"}, status=404)
    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=404)
    

# @api_view(['GET'])
# def find_buddies(request):

#     sport = request.GET.get("sport")
#     city = request.GET.get("city")

#     profiles = Profile.objects.all()

#     if sport:
#         profiles = profiles.filter(sport__icontains=sport)

#     if city:
#         profiles = profiles.filter(city__icontains=city)

#     serializer = ProfileSerializer(profiles, many=True)

#     return Response(serializer.data)



@api_view(['GET'])
def find_buddies(request):

    profiles = Profile.objects.all()

    data = []

    for profile in profiles:

        avg_rating = Rating.objects.filter(
            to_user=profile.user
        ).aggregate(avg=Avg('rating'))['avg']

        data.append({
            "id": profile.id,
            "user": profile.user.username,
            "full_name": profile.full_name,
            "sport": profile.sport,
            "city": profile.city,
             "age": profile.age,
            "rating": round(avg_rating, 1) if avg_rating else 0,
            "profile_image": profile.profile_image.url if profile.profile_image else None
        })

    return Response(data)



# @api_view(['GET'])
# def find_buddies(request):

#     profiles = Profile.objects.all()

#     data = []

#     for profile in profiles:
#         data.append({
#             "id": profile.id,
#             "user": profile.user.username,
#             "full_name": profile.full_name,
#             "sport": profile.sport,
#             "city": profile.city,
#             "profile_image": profile.profile_image.url if profile.profile_image else None
#         })

#     return Response(data)

@api_view(['GET'])
def view_profile(request, username):

    try:

        user = User.objects.get(username=username)
        profile = Profile.objects.get(user=user)

        data = {
            "username": user.username,
            "full_name": profile.full_name,
            "sport": profile.sport,
            "city": profile.city,
            "age": profile.age,
            "profile_image": profile.profile_image.url if profile.profile_image else None
        }

        return Response(data)

    except:
        return Response({"error": "Profile not found"}, status=404)

# @api_view(['GET'])
# def view_profile(request, username):
#     try:
#         user = User.objects.get(username=username)
#         profile = Profile.objects.get(user=user)
#         stats, created = PlayerStats.objects.get_or_create(user=user)
#         buddies = Connection.objects.filter(sender=user).count()
#         data = {
#             "username": user.username,
#             "full_name": profile.full_name,
#             "sport": profile.sport,
#             "city": profile.city,
#             "age": profile.age,
#             "rating": stats.rating,
#             "feedback": stats.feedback_count,
#             "matches": stats.matches_played,
#             "wins": stats.wins,
#             "losses": stats.losses,
#             "favorite_sport": stats.favorite_sport,
#             "buddies": buddies,
#             "profile_image": profile.profile_image.url if profile.profile_image else None
#         }

#         return Response(data)

#     except:

#         return Response({"error":"Profile not found"})
    

@api_view(['POST'])
def connect_buddy(request):

    sender_username = request.data.get("sender")
    receiver_username = request.data.get("receiver")

    try:

        sender = User.objects.get(username=sender_username)
        receiver = User.objects.get(username=receiver_username)

        Connection.objects.create(
            sender=sender,
            receiver=receiver
        )

        return Response({"success": True})

    except:
        return Response({"success": False})
@api_view(['POST'])
def send_message(request):

    sender = request.data.get("sender")
    receiver = request.data.get("receiver")
    text = request.data.get("message")

    try:

        sender_user = User.objects.get(username=sender)
        receiver_user = User.objects.get(username=receiver)

        # Check for block
        is_blocked = BlockUser.objects.filter(
            blocker=sender_user, blocked=receiver_user
        ).exists() or BlockUser.objects.filter(
            blocker=receiver_user, blocked=sender_user
        ).exists()

        if is_blocked:
            return Response({"success": False, "error": "Cannot send message. User is blocked."})

        # Save chat message
        Message.objects.create(
            sender=sender_user,
            receiver=receiver_user,
            message=text
        )

        # 🔔 Save notification in database
        Notification.objects.create(
            user=receiver_user,
            sender=sender_user,
            message=f"{sender} sent you a message",
            type="message"
        )

        # 🔔 Send real-time notification via WebSocket
        channel_layer = get_channel_layer()

        async_to_sync(channel_layer.group_send)(
            f"notifications_{receiver}",
            {
                "type": "send_notification",
                "message": f"{sender} sent you a message"
            }
        )

        return Response({"success": True})

    except Exception as e:

        return Response({
            "success": False,
            "error": str(e)
        })

@api_view(['GET'])
def chat_history(request, user1, user2):

    user1 = User.objects.get(username=user1)
    user2 = User.objects.get(username=user2)

    messages = Message.objects.filter(
        sender__in=[user1, user2],
        receiver__in=[user1, user2]
    ).order_by("timestamp")

    data = []

    for m in messages:

        profile = Profile.objects.get(user=m.sender)

        data.append({

            "sender": m.sender.username,
            "message": m.message,
            "time": m.timestamp.strftime("%H:%M"),
            "seen": m.seen,
            "profile_image": profile.profile_image.url if profile.profile_image else None

        })

        # mark message as seen
        if m.receiver == user1:
            m.seen = True
            m.save()

    return Response(data)

typing_users = {}

@api_view(['POST'])
def typing_status(request):

    sender = request.data.get("sender")
    receiver = request.data.get("receiver")
    typing = request.data.get("typing")

    typing_users[f"{sender}-{receiver}"] = typing

    return Response({"success": True})

@api_view(['GET'])
def check_typing(request, sender, receiver):

    key = f"{sender}-{receiver}"

    return Response({
        "typing": typing_users.get(key, False)
    })

@api_view(['POST'])
def block_user(request):

    blocker_username = request.data.get("blocker")
    blocked_username = request.data.get("blocked")

    try:

        blocker = User.objects.get(username=blocker_username)
        blocked = User.objects.get(username=blocked_username)

        BlockUser.objects.get_or_create(
            blocker=blocker,
            blocked=blocked,
        )

        return Response({"success": True})

    except Exception as e:

        return Response({"success": False, "error": str(e)})

@api_view(['POST'])
def unblock_user(request):

    blocker_username = request.data.get("blocker")
    blocked_username = request.data.get("blocked")

    try:

        blocker = User.objects.get(username=blocker_username)
        blocked = User.objects.get(username=blocked_username)

        BlockUser.objects.filter(blocker=blocker, blocked=blocked).delete()

        return Response({"success": True})

    except Exception as e:

        return Response({"success": False, "error": str(e)})

@api_view(['GET'])
def check_block_status(request, user1, user2):
    try:
        u1 = User.objects.get(username=user1)
        u2 = User.objects.get(username=user2)

        blocked_by_me = BlockUser.objects.filter(blocker=u1, blocked=u2).exists()
        blocked_by_them = BlockUser.objects.filter(blocker=u2, blocked=u1).exists()

        return Response({
            "success": True,
            "blockedByMe": blocked_by_me,
            "blockedByThem": blocked_by_them
        })
    except Exception as e:
        return Response({"success": False, "error": str(e)})
    
@api_view(['POST'])
def report_user(request):

    reporter_username = request.data.get("reporter")
    reported_username = request.data.get("reported")
    reason = request.data.get("reason")

    try:

        reporter = User.objects.get(username=reporter_username)
        reported = User.objects.get(username=reported_username)

        ReportUser.objects.create(
            reporter=reporter,
            reported=reported,
            reason=reason
        )

        return Response({"success": True})

    except Exception as e:

        return Response({"success": False, "error": str(e)})
    
# @api_view(['POST'])
# def create_event(request):

#     username = request.data.get("creator")

#     try:

#         user = User.objects.get(username=username)

#         Event.objects.create(
#             creator=user,
#             name=request.data.get("name"),
#             date=request.data.get("date"),
#             location=request.data.get("location"),
#             details=request.data.get("details")
#         )

#         return Response({"success": True})

#     except Exception as e:

#         return Response({"success": False, "error": str(e)})

# @api_view(['POST'])
# def create_event(request):

#     try:

#         user = User.objects.get(username=request.data.get("creator"))

#         event = Event.objects.create(

#             creator=user,
#             name=request.data.get("name"),
#             sport=request.data.get("sport"),
#             date=request.data.get("date"),
#             time=request.data.get("time"),
#             location=request.data.get("location"),
#             price=request.data.get("price"),
#             capacity=request.data.get("capacity"),
#             skill_level=request.data.get("skill_level"),
#             description=request.data.get("description"),
#             equipment=request.data.get("equipment"),
#             contact=request.data.get("contact")

#         )

#         return Response({"success": True})

#     except Exception as e:
#         return Response({"success": False, "error": str(e)})
@api_view(['POST'])
def create_event(request):

    try:

        print("EVENT DATA RECEIVED:", request.data)

        username = request.data.get("creator")

        if not username:
            return Response({"success": False, "error": "Creator missing"})

        user = User.objects.get(username=username)

        name = request.data.get("name")
        sport = request.data.get("sport")
        date = request.data.get("date")
        time = request.data.get("time")
        location = request.data.get("location")
        price = int(request.data.get("price") or 0)
        capacity = int(request.data.get("capacity") or 10)
        skill_level = request.data.get("skill_level")
        description = request.data.get("description")
        equipment = request.data.get("equipment")
        contact = request.data.get("contact")

        event = Event.objects.create(
            creator=user,
            name=name,
            sport=sport,
            date=date,
            time=time,
            location=location,
            price=price,
            capacity=capacity,
            skill_level=skill_level,
            description=description,
            equipment=equipment,
            contact=contact
        )

        return Response({
            "success": True,
            "event_id": event.id
        })

    except Exception as e:

        print("CREATE EVENT ERROR:", e)

        return Response({
            "success": False,
            "error": str(e)
        })

# @api_view(['GET'])
# def get_events(request):

#     events = Event.objects.all().order_by("-date")

#     data = []

#     for event in events:

#         data.append({
#             "id": event.id,
#             "name": event.name,
#             "date": event.date,
#             "location": event.location,
#             "details": event.details,
#             "creator": event.creator.username
#         })

#     return Response(data)
# @api_view(['GET'])
# def get_events(request):

#     events = Event.objects.all().order_by("-date")

#     data = []

#     for event in events:

#         participants = EventParticipant.objects.filter(event=event).count()

#         data.append({
#             "id": event.id,
#             "name": event.name,
#             "sport": event.sport,
#             "date": event.date,
#             "time": event.time,
#             "location": event.location,
#             "price": event.price,
#             "capacity": event.capacity,
#             "skill_level": event.skill_level,
#             "description": event.description,
#             "creator": event.creator.username,
#             "participants": participants
#         })

#     return Response(data)

@api_view(['GET'])
def get_events(request):

    events = Event.objects.all().order_by("-date")

    data = []

    for event in events:

        participants = event.participants.count()
        remaining_players = event.capacity - participants
        is_closed = participants >= event.capacity

        # GET PARTICIPANT PROFILE DATA
        participant_profiles = []

        for participant in event.participants.all():
            profile = participant.profile

            participant_profiles.append({
                "username": participant.username,
                "profile_pic": profile.profile_image.url if profile.profile_image else None
            })

        data.append({
            "id": event.id,
            "name": event.name,
            "sport": event.sport,
            "date": event.date,
            "time": event.time,
            "location": event.location,
            "price": event.price,
            "capacity": event.capacity,
            "skill_level": event.skill_level,
            "description": event.description,
            "creator": event.creator.username,

            "participants": participants,
            "remaining_players": remaining_players,
            "is_closed": is_closed,

            # ADD THIS
            "participant_profiles": participant_profiles
        })

    return Response(data)





# @api_view(['GET'])
# def get_events(request):

#     events = Event.objects.all().order_by("-date")

#     data = []

#     for event in events:

#         participants = event.participants.count()
#         remaining_players = event.capacity - participants
#         is_closed = participants >= event.capacity

#         data.append({
#             "id": event.id,
#             "name": event.name,
#             "sport": event.sport,
#             "date": event.date,
#             "time": event.time,
#             "location": event.location,
#             "price": event.price,
#             "capacity": event.capacity,
#             "skill_level": event.skill_level,
#             "description": event.description,
#             "creator": event.creator.username,

#             "participants": participants,
#             "remaining_players": remaining_players,
#             "is_closed": is_closed
#         })

#     return Response(data)

# @api_view(['GET'])
# def get_event(request, event_id):

#     try:

#         event = Event.objects.get(id=event_id)

#         data = {
#             "id": event.id,
#             "name": event.name,
#             "sport": event.sport,
#             "date": event.date,
#             "time": event.time,
#             "location": event.location,
#             "price": event.price,
#             "capacity": event.capacity,
#             "skill_level": event.skill_level,
#             "description": event.description,
#             "creator": event.creator.username
#         }

#         return JsonResponse(data)

#     except Event.DoesNotExist:

#         return JsonResponse({"error": "Event not found"})
@api_view(['GET'])
def get_event(request, event_id):

    try:

        event = Event.objects.get(id=event_id)

        participants = event.participants.count()
        remaining_players = event.capacity - participants
        is_closed = participants >= event.capacity

        data = {
            "id": event.id,
            "name": event.name,
            "sport": event.sport,
            "date": event.date,
            "time": event.time,
            "location": event.location,
            "price": event.price,
            "capacity": event.capacity,
            "skill_level": event.skill_level,
            "description": event.description,
            "creator": event.creator.username,

            "participants": participants,
            "remaining_players": remaining_players,
            "is_closed": is_closed
        }

        return JsonResponse(data)

    except Event.DoesNotExist:

        return JsonResponse({"error": "Event not found"})
    
# @api_view(['DELETE'])
# def delete_event(request, id):
#     try:
#         event = Event.objects.get(id=id)
#         event.delete()
#         return Response({"success": True})
#     except:
#         return Response({"success": False})
@api_view(['DELETE'])
def delete_event(request, id):

    username = request.data.get("username")

    try:

        event = Event.objects.get(id=id)

        if event.creator.username != username:
            return Response({"success": False, "message": "Not allowed"})

        event.delete()

        return Response({"success": True})

    except:
        return Response({"success": False})
    
@csrf_exempt
def join_event(request):

    if request.method == "POST":

        data = json.loads(request.body)

        username = data.get("username")
        event_id = data.get("event_id")

        try:
            user = User.objects.get(username=username)
            event = Event.objects.get(id=event_id)
        except:
            return JsonResponse({"success": False, "message": "User or Event not found"})


        # ❌ Prevent joining if event already closed
        if event.is_closed:
            return JsonResponse({"success": False, "message": "Event is already full"})


        # ❌ Prevent duplicate joining
        if user in event.participants.all():
            return JsonResponse({"success": False, "message": "You already joined this event"})


        # ❌ Check capacity
        if event.participants.count() >= event.capacity:
            event.is_closed = True
            event.save()
            return JsonResponse({"success": False, "message": "Event capacity reached"})


        # ✅ Add player
        event.participants.add(user)


        # ✅ Auto close event if capacity reached
        if event.participants.count() >= event.capacity:
            event.is_closed = True

        event.save()


        # 🔔 Save notification in database
        Notification.objects.create(
            user=event.creator,
            sender=user,
            message=f"{user.username} joined your event '{event.name}'",
            type="event_join"
        )


        # 🔔 Send real-time notification (WebSocket)
        from channels.layers import get_channel_layer
        from asgiref.sync import async_to_sync

        channel_layer = get_channel_layer()

        async_to_sync(channel_layer.group_send)(
            f"notifications_{event.creator.username}",
            {
                "type": "send_notification",
                "message": f"{user.username} joined your event '{event.name}'"
            }
        )

        # ✅ Remaining players
        remaining = event.capacity - event.participants.count()

        return JsonResponse({
            "success": True,
            "remaining_players": remaining,
            "is_closed": event.is_closed
        })

# def get_notifications(request, username):

#     user = User.objects.get(username=username)
#     notifications = Notification.objects.filter(user=user).order_by("-created_at")
#     data = []
#     for n in notifications:
#         data.append({
#             "message": n.message
#         })

#     return JsonResponse(data, safe=False)  

def get_notifications(request, username):

    user = User.objects.get(username=username)

    notifications = Notification.objects.filter(user=user).order_by("-created_at")

    data = []

    for n in notifications:
        data.append({
            "id": n.id,
            "message": n.message,
            "is_read": n.is_read
        })

    return JsonResponse(data, safe=False)

@api_view(['POST'])
def mark_notifications_read(request):

    username = request.data.get("username")

    try:
        user = User.objects.get(username=username)

        # update notifications
        Notification.objects.filter(
            user=user,
            is_read=False
        ).update(is_read=True)

        return Response({
            "success": True
        })

    except User.DoesNotExist:
        return Response({
            "success": False,
            "message": "User not found"
        })


@api_view(['GET'])
def dashboard_stats(request, username):
    try:
        user = User.objects.get(username=username)
        profile = Profile.objects.get(user=user)
        stats, created = PlayerStats.objects.get_or_create(user=user)

        # Calculate rating and feedback from actual social interactions
        avg_rating = Rating.objects.filter(to_user=user).aggregate(Avg('rating'))['rating__avg'] or 0
        feedback_count = Feedback.objects.filter(receiver=user).count()

        buddies = Connection.objects.filter(sender=user).count()
        events = Event.objects.filter(creator=user).count()

        data = {
            "name": profile.full_name,
            "sport": profile.sport,
            "rating": round(avg_rating, 1),
            "feedback": feedback_count,
            "matches": stats.matches_played,
            "wins": stats.wins,
            "losses": stats.losses,
            "favorite_sport": stats.favorite_sport if stats.favorite_sport else profile.sport,
            "buddies": buddies,
            "events": events,
            "profile_image": profile.profile_image.url if profile.profile_image else None
        }
        return Response(data)
    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=404)
    except Profile.DoesNotExist:
        return Response({"error": "Profile not found"}, status=404)
    except Exception as e:
        return Response({"error": f"{e}"}, status=500)
    
