from django.db import models

class Employee(models.Model):
    name = models.CharField(max_length=50)
    role = models.CharField(max_length=50)
    department = models.CharField( max_length=50)
    email = models.EmailField(unique=True, max_length=254)
    
    def __str__(self):
        return self.name
    