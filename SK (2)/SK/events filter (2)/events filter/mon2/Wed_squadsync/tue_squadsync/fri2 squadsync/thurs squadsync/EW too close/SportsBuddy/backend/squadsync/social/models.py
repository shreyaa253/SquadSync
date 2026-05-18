# from django.db import models
# from django.contrib.auth.models import User

# class Rating(models.Model):
#     rater = models.ForeignKey(User, on_delete=models.CASCADE, related_name="given_ratings")
#     player = models.ForeignKey(User, on_delete=models.CASCADE, related_name="received_ratings")
#     rating = models.IntegerField()

#     def __str__(self):
#         return f"{self.rater} rated {self.player} - {self.rating}"


# class Feedback(models.Model):
#     sender = models.ForeignKey(User, on_delete=models.CASCADE)
#     receiver = models.ForeignKey(User, on_delete=models.CASCADE, related_name="feedbacks")
#     message = models.TextField()

#     def __str__(self):
#         return f"{self.sender} -> {self.receiver}"


# class Buddy(models.Model):
#     follower = models.ForeignKey(User, on_delete=models.CASCADE, related_name="following")
#     following = models.ForeignKey(User, on_delete=models.CASCADE, related_name="followers")

#     def __str__(self):
#         return f"{self.follower} follows {self.following}"


from django.db import models
from django.contrib.auth.models import User


class Rating(models.Model):
    from_user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="given_ratings")
    to_user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="received_ratings")
    rating = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

class Feedback(models.Model):

    sender = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="feedback_sent"
    )

    receiver = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="feedback_received"
    )

    message = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.sender} → {self.receiver}"


class Buddy(models.Model):

    follower = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="following"
    )

    following = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="followers"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.follower} follows {self.following}"