from django import forms
from django.contrib.auth.models import User
import re

class CustomUserCreationForm(forms.ModelForm):
    username = forms.CharField(label='Username', help_text=None)
    email = forms.EmailField(label='Email', help_text=None)
    password1 = forms.CharField(label='Password', widget=forms.PasswordInput)
    password2 = forms.CharField(label='Confirm Password', widget=forms.PasswordInput)

    class Meta:
        model = User
        fields = ('username', 'email')


    def clean_username(self):
        username = self.cleaned_data['username']
        errors = []
        if len(username) < 8:
            errors.append("Username must be at least 8 characters.")
        if not re.search(r'[A-Z]', username):
            errors.append("Username must contain at least one uppercase letter.")
        if not re.search(r'\d', username):
            errors.append("Username must contain at least one number.")
        if errors:
            raise forms.ValidationError(errors)
        return username

    def clean_password1(self):
        password = self.cleaned_data.get('password1')
        errors = []
        if not password:
            raise forms.ValidationError(errors)
        if len(password) < 8:
            errors.append("Password must be at least 8 characters.")
        if not re.search(r'[!@#$%^&*(),.?\":{}|<>]', password):
            errors.append("Password must contain at least one special character.")
        if not re.search(r'[A-Z]', password):
            errors.append("Password must contain at least one uppercase letter.")
        if not re.search(r'[a-z]', password):
            errors.append("Password must contain at least one lowercase letter.")
        if not re.search(r'\d', password):
            errors.append("Password must contain at least one number.")
        if errors:
            raise forms.ValidationError(errors)
        return password



    def clean_email(self):
        email = self.cleaned_data['email']
        if not (email.endswith('@gmail.com') or email.endswith('@lpu.in')):
            raise forms.ValidationError("Email must end with @gmail.com or @lpu.in")
        return email

    def clean(self):
        cleaned_data = super().clean()
        password1 = cleaned_data.get("password1")
        password2 = cleaned_data.get("password2")
        if password1 and password2 and password1 != password2:
            self.add_error("password2", "Passwords do not match.")
        # Call password validation so errors display
        self.clean_password1()
        return cleaned_data

    def save(self, commit=True):
        user = super().save(commit=False)
        user.set_password(self.cleaned_data["password1"])
        if commit:
            user.save()
        return user
