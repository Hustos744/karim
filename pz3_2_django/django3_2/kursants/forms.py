from django import forms
from .models import Kursant

class KursantForm(forms.ModelForm):
    class Meta:
        model = Kursant
        fields = ['name', 'age', 'military_rank', 'created_at']
        widgets = {
            'created_at': forms.DateTimeInput(attrs={'type': 'datetime-local'})
        }
