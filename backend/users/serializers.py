from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password as django_validate_password
from rest_framework import serializers

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]

    def validate_password(self, value):
        django_validate_password(value)   # rejects weak passwords like "12345678"
        return value

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)  # hashes the password