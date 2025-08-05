from django.shortcuts import render, get_object_or_404, redirect
from django.core.paginator import Paginator
from .models import Kursant
from .forms import KursantForm


def kursant_list(request):
    kursants_all = Kursant.objects.all().order_by('id')
    paginator = Paginator(kursants_all, 18)  # 10 записів на сторінку

    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    form = KursantForm()
    context = {
        'page_obj': page_obj,
        'form': form,
    }
    return render(request, 'list.html', context)


def add_kursant(request):
    if request.method == 'POST':
        form = KursantForm(request.POST)
        if form.is_valid():
            form.save()
    return redirect('kursant_list')


def edit_kursant(request, pk):
    kursant = get_object_or_404(Kursant, pk=pk)
    if request.method == 'POST':
        form = KursantForm(request.POST, instance=kursant)
        if form.is_valid():
            form.save()
    return redirect('kursant_list')


def delete_kursant(request, pk):
    kursant = get_object_or_404(Kursant, pk=pk)
    if request.method == 'POST':
        kursant.delete()
    return redirect('kursant_list')
