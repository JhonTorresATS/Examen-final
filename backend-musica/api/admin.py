from django.contrib import admin
from .models import Artist, Album

@admin.register(Artist)
class ArtistAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'genre', 'country', 'created_at')
    search_fields = ('name',)

@admin.register(Album)
class AlbumAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'genre', 'artist') 
    list_filter = ('artist', 'genre')
    search_fields = ('title',)