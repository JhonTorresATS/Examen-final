from rest_framework import serializers
from .models import Artist, Album
from django.core.files.base import ContentFile
import base64

class AlbumSerializer(serializers.ModelSerializer):
    picture = serializers.CharField(required=False, allow_blank=True)
    picture_url = serializers.SerializerMethodField()
    artist_name = serializers.CharField(source='artist.name', read_only=True)
    

    class Meta:
        model = Album
        fields = ['id', 'title', 'genre', 'release_date', 'picture', 'picture_url', 'artist', 'artist_name']  # 👈 AÑADIR 'artist_name'

    def validate_picture(self, value):
        if value and not isinstance(value, str):
            return value
        if value and ';base64,' in value:
            try:
                format, imgstr = value.split(';base64,')
                ext = format.split('/')[-1]
                return ContentFile(
                    base64.b64decode(imgstr),
                    name=f'album_{self.instance.id if self.instance else "new"}.{ext}'
                )
            except Exception:
                raise serializers.ValidationError("La imagen no está en formato base64 válido.")
        return value

    def get_picture_url(self, obj):
        if obj.picture:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.picture.url)
            return obj.picture.url
        return None

class ArtistSerializer(serializers.ModelSerializer):
    albums = AlbumSerializer(many=True, read_only=True)
    picture = serializers.CharField(required=False, allow_blank=True)
    

    class Meta:
        model = Artist
        fields = ['id', 'name', 'genre', 'country', 'bio', 'created_at', 'picture', 'albums']

    def validate_picture(self, value):
        if value and not isinstance(value, str):
            return value
        if value and ';base64,' in value:
            try:
                format, imgstr = value.split(';base64,')
                ext = format.split('/')[-1]
                return ContentFile(
                    base64.b64decode(imgstr),
                    name=f'artist_{self.instance.id if self.instance else "new"}.{ext}'
                )
            except Exception:
                raise serializers.ValidationError("La imagen no está en formato base64 válido.")
        return value