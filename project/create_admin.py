import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings')
django.setup()

from Accounts.models import CustomUser

email = 'admin@gmail.com'
password = 'admin@1234'

if not CustomUser.objects.filter(email=email).exists():
    CustomUser.objects.create_superuser(email, password)
    print(f"Superuser '{email}' created successfully!")
else:
    print(f"Superuser '{email}' already exists.")
