import json
from channels.generic.websocket import AsyncWebsocketConsumer
from django.contrib.auth.models import User
from .models import Message, Notification
from channels.db import database_sync_to_async


class ChatConsumer(AsyncWebsocketConsumer):

    async def connect(self):

        self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
        self.room_group_name = f"chat_{self.room_name}"

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):

        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):

        data = json.loads(text_data)

        message = data["message"]
        sender = data["sender"]
        receiver = data["receiver"]

        sender_user = await self.get_user(sender)
        receiver_user = await self.get_user(receiver)

        # Save chat message
        await self.save_message(sender_user, receiver_user, message)

        # Save notification
        await self.save_notification(sender_user, receiver_user)

        # Send chat message to chat room
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "chat_message",
                "message": message,
                "sender": sender,
            }
        )

        # Send real-time notification
        await self.channel_layer.group_send(
            f"notifications_{receiver}",
            {
                "type": "send_notification",
                "message": f"{sender} sent you a message"
            }
        )

    async def chat_message(self, event):

        await self.send(text_data=json.dumps({
            "message": event["message"],
            "sender": event["sender"],
        }))

    # ---------------- DB OPERATIONS ---------------- #

    @database_sync_to_async
    def get_user(self, username):
        return User.objects.get(username=username)

    @database_sync_to_async
    def save_message(self, sender, receiver, message):
        Message.objects.create(
            sender=sender,
            receiver=receiver,
            message=message
        )

    @database_sync_to_async
    def save_notification(self, sender, receiver):
        Notification.objects.create(
            user=receiver,
            sender=sender,
            message=f"{sender.username} sent you a message",
            type="message"
        )


class NotificationConsumer(AsyncWebsocketConsumer):

    async def connect(self):

        self.username = self.scope['url_route']['kwargs']['username']
        self.room_group_name = f'notifications_{self.username}'

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):

        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def send_notification(self, event):

        await self.send(text_data=json.dumps({
            'message': event['message']
        }))





# import json
# from channels.generic.websocket import AsyncWebsocketConsumer
# from django.contrib.auth.models import User
# from .models import Message


# class ChatConsumer(AsyncWebsocketConsumer):

#     async def connect(self):

#         self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
#         self.room_group_name = f"chat_{self.room_name}"

#         await self.channel_layer.group_add(
#             self.room_group_name,
#             self.channel_name
#         )

#         await self.accept()

#     async def disconnect(self, close_code):

#         await self.channel_layer.group_discard(
#             self.room_group_name,
#             self.channel_name
#         )

#     async def receive(self, text_data):

#         data = json.loads(text_data)

#         message = data["message"]
#         sender = data["sender"]
#         receiver = data["receiver"]

#         sender_user = User.objects.get(username=sender)
#         receiver_user = User.objects.get(username=receiver)

#         Message.objects.create(
#             sender=sender_user,
#             receiver=receiver_user,
#             message=message
#         )

#         await self.channel_layer.group_send(
#             self.room_group_name,
#             {
#                 "type": "chat_message",
#                 "message": message,
#                 "sender": sender,
#             }
#         )

#     async def chat_message(self, event):

#         await self.send(text_data=json.dumps({
#             "message": event["message"],
#             "sender": event["sender"],
#         }))

# class NotificationConsumer(AsyncWebsocketConsumer):

#     async def connect(self):

#         self.username = self.scope['url_route']['kwargs']['username']
#         self.room_group_name = f'notifications_{self.username}'

#         await self.channel_layer.group_add(
#             self.room_group_name,
#             self.channel_name
#         )

#         await self.accept()

#     async def disconnect(self, close_code):

#         await self.channel_layer.group_discard(
#             self.room_group_name,
#             self.channel_name
#         )

#     async def send_notification(self, event):

#         await self.send(text_data=json.dumps({
#             'message': event['message']
#         }))