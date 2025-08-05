from django.db import models

class Kursant(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    military_rank = models.CharField(max_length=100)
    created_at = models.DateTimeField()

    def __str__(self):
        return self.name

    class Meta:
        db_table = 'kursants'
        managed = False
