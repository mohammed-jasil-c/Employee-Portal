from django import forms
from django.contrib.auth import authenticate

class LoginForm(forms.Form):
    email = forms.EmailField()
    password = forms.CharField(widget=forms.PasswordInput)

    def clean(self):
        cleaned_data = super().clean()
        user = authenticate(
            username=cleaned_data.get('email'),
            password=cleaned_data.get('password')
        )
        if not user:
            raise forms.ValidationError("Invalid credentials")
        return cleaned_data