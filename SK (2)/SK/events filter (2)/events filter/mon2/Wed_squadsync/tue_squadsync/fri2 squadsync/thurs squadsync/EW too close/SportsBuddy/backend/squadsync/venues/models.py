from django.db import models


class Venue(models.Model):
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=300)
    price_per_hour = models.IntegerField()
    image = models.ImageField(upload_to='venues/')
    facilities = models.TextField()
    created_by = models.CharField(max_length=100)


    def __str__(self):
        return self.name




class Slot(models.Model):
    venue = models.ForeignKey(Venue, on_delete=models.CASCADE, related_name='slots')
    time = models.CharField(max_length=50)
    is_booked = models.BooleanField(default=False)




class Booking(models.Model):
    venue = models.ForeignKey(Venue, on_delete=models.CASCADE)
    user = models.CharField(max_length=100)
    date = models.DateField()
    slot = models.CharField(max_length=50)
    players = models.IntegerField()
    payment_status = models.CharField(max_length=50)


