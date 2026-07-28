from django.db import models

class Artist(models.Model):
    name = models.CharField(max_length=100)
    genre = models.CharField(max_length=100, default='Desconocido')
    country = models.CharField(max_length=100, default='Desconocido')
    bio = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    picture = models.ImageField(upload_to='artist_pictures/', null=True, blank=True)

    def __str__(self):
        return self.name

class Album(models.Model):
    title = models.CharField(max_length=200)
    genre = models.CharField(max_length=100, default='Desconocido')
    release_date = models.DateField()
    artist = models.ForeignKey(Artist, on_delete=models.CASCADE, related_name='albums')
    picture = models.ImageField(upload_to='album_pictures/', null=True, blank=True)

    def __str__(self):
        return self.title