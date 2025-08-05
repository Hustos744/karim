from django.urls import path
from . import views

urlpatterns = [
    path('', views.kursant_list, name='kursant_list'),
    path('add/', views.add_kursant, name='add_kursant'),
    path('edit/<int:pk>/', views.edit_kursant, name='edit_kursant'),
    path('delete/<int:pk>/', views.delete_kursant, name='delete_kursant'),
]
