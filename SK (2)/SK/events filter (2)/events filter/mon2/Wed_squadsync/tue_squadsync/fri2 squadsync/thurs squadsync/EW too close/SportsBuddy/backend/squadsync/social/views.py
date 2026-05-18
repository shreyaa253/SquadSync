from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.db.models import Avg
from .models import Rating, Feedback, Buddy


# ⭐ RATE PLAYER
@api_view(['POST'])
def rate_player(request):

    sender_username = request.data.get("sender")
    player_username = request.data.get("player")
    rating_value = request.data.get("rating")

    try:
        from_user = User.objects.get(username=sender_username)
        to_user = User.objects.get(username=player_username)

        Rating.objects.update_or_create(
            from_user=from_user,
            to_user=to_user,
            defaults={"rating": rating_value}
        )

        return Response({"success": True})

    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=404)


# ⭐ GET PLAYER RATING
@api_view(['GET'])
def player_rating(request, username):

    try:

        player = User.objects.get(username=username)

        ratings = Rating.objects.filter(to_user=player)

        avg = ratings.aggregate(Avg('rating'))['rating__avg']
        count = ratings.count()

        return Response({
            "average": avg if avg else 0,
            "count": count
        })

    except User.DoesNotExist:

        return Response({
            "average": 0,
            "count": 0
        })


# 💬 SEND FEEDBACK
@api_view(['POST'])
def send_feedback(request):

    sender_username = request.data.get("sender")
    receiver_username = request.data.get("receiver")
    message = request.data.get("message")

    try:

        sender = User.objects.get(username=sender_username)
        receiver = User.objects.get(username=receiver_username)

        Feedback.objects.create(
            sender=sender,
            receiver=receiver,
            message=message
        )

        return Response({"success": True})

    except User.DoesNotExist:

        return Response({"error": "User not found"}, status=404)


# 👥 ADD BUDDY
@api_view(['POST'])
def follow_player(request):

    follower_username = request.data.get("follower")
    following_username = request.data.get("following")

    if not follower_username or not following_username:
        return Response({"error": "Missing usernames"}, status=400)

    try:

        follower = User.objects.get(username=follower_username)
        following = User.objects.get(username=following_username)

    except User.DoesNotExist:

        return Response({"error": "User not found"}, status=404)

    if Buddy.objects.filter(follower=follower, following=following).exists():
        return Response({"message": "Already buddies"})

    Buddy.objects.create(
        follower=follower,
        following=following
    )

    return Response({"success": True})


@api_view(['POST'])
def add_buddy(request):

    follower_username = request.data.get("follower")
    following_username = request.data.get("following")

    follower = User.objects.get(username=follower_username)
    following = User.objects.get(username=following_username)

    Buddy.objects.create(
        follower=follower,
        following=following
    )

    return Response({"success": True})



























































































# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from django.contrib.auth.models import User
# from .models import Rating, Feedback, Buddy
# from django.db.models import Avg
# import json
# from django.http import JsonResponse

# @api_view(['POST'])
# def rate_player(request):

#     rater_username = request.data.get("sender")
#     player_username = request.data.get("player")
#     rating_value = request.data.get("rating")

#     rater = User.objects.get(username=rater_username)
#     player = User.objects.get(username=player_username)

#     Rating.objects.update_or_create(
#         rater=rater,
#         player=player,
#         defaults={"rating": rating_value}
#     )

#     return Response({"success": True})


# def give_rating(request):

#     if request.method == "POST":
#         data = json.loads(request.body)

#         from_user = data.get("from_user")
#         to_user = data.get("to_user")
#         rating_value = data.get("rating")

#         try:
#             from_user_obj = User.objects.get(id=from_user)
#             to_user_obj = User.objects.get(id=to_user)

#             rating = Rating.objects.create(
#                 from_user=from_user_obj,
#                 to_user=to_user_obj,
#                 rating=rating_value
#             )

#             return JsonResponse({"message": "Rating submitted successfully"})

#         except Exception as e:
#             return JsonResponse({"error": str(e)}, status=400)

# @api_view(['POST'])
# def send_feedback(request):

#     sender_username = request.data.get("sender")
#     receiver_username = request.data.get("receiver")
#     message = request.data.get("message")

#     sender = User.objects.get(username=sender_username)
#     receiver = User.objects.get(username=receiver_username)

#     Feedback.objects.create(
#         sender=sender,
#         receiver=receiver,
#         message=message
#     )

#     return Response({"success": True})


# @api_view(['POST'])
# def follow_player(request):

#     follower_username = request.data.get("follower")
#     following_username = request.data.get("following")

#     if not follower_username or not following_username:
#         return Response({"error": "Missing usernames"}, status=400)

#     try:
#         follower = User.objects.get(username=follower_username)
#         following = User.objects.get(username=following_username)

#     except User.DoesNotExist:
#         return Response({"error": "User not found"}, status=404)

#     # prevent duplicate buddy
#     if Buddy.objects.filter(follower=follower, following=following).exists():
#         return Response({"message": "Already buddies"})

#     Buddy.objects.create(
#         follower=follower,
#         following=following
#     )

#     return Response({"success": True})

# @api_view(['POST'])
# def add_buddy(request):

#     follower_username = request.data.get("follower")
#     following_username = request.data.get("following")

#     follower = User.objects.get(username=follower_username)
#     following = User.objects.get(username=following_username)

#     Buddy.objects.create(
#         follower=follower,
#         following=following
#     )

#     return Response({"success": True})


# @api_view(['POST'])
# def send_feedback(request):

#     sender_username = request.data.get("sender")
#     receiver_username = request.data.get("receiver")
#     message = request.data.get("message")

#     sender = User.objects.get(username=sender_username)
#     receiver = User.objects.get(username=receiver_username)

#     Feedback.objects.create(
#         sender=sender,
#         receiver=receiver,
#         message=message
#     )

#     return Response({"success": True})

# @api_view(['GET'])
# def player_rating(request, username):

#     player = User.objects.get(username=username)

#     ratings = Rating.objects.filter(player=player)

#     avg = ratings.aggregate(Avg('rating'))['rating__avg']
#     count = ratings.count()

#     return Response({
#         "average": avg if avg else 0,
#         "count": count
#     })