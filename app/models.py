from django.db import models

class Students(models.Model):
    name=models.CharField(max_length=30)
    address=models.CharField(max_length=30)
    fee=models.IntegerField()
# Create your models here.
