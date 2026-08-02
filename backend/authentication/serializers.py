from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import default_token_generator
from django.utils.encoding import force_bytes, force_str
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

User = get_user_model()


class SignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ["id", "email", "full_name", "password"]

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return value

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Authenticates with email + password instead of Django's default username field."""

    username_field = User.USERNAME_FIELD

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["full_name"] = user.full_name
        return token


class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def send_reset_email(self, request):
        email = self.validated_data["email"]
        try:
            user = User.objects.get(email__iexact=email)
        except User.DoesNotExist:
            # Deliberately silent — do not reveal whether an account exists.
            return

        uid = urlsafe_base64_encode(force_bytes(user.pk))
        token = default_token_generator.make_token(user)
        reset_link = f"{request.META.get('HTTP_ORIGIN', '')}/reset-password?uid={uid}&token={token}"

        from django.core.mail import send_mail

        send_mail(
            subject="Reset your StudySphere password",
            message=f"Reset your password here: {reset_link}",
            from_email="no-reply@studysphere.io",
            recipient_list=[email],
        )


class ResetPasswordSerializer(serializers.Serializer):
    uid = serializers.CharField()
    token = serializers.CharField()
    new_password = serializers.CharField(min_length=8)

    def save(self):
        uid = force_str(urlsafe_base64_decode(self.validated_data["uid"]))
        user = User.objects.get(pk=uid)

        if not default_token_generator.check_token(user, self.validated_data["token"]):
            raise serializers.ValidationError("This reset link is invalid or has expired.")

        user.set_password(self.validated_data["new_password"])
        user.save()
        return user
