from django.contrib import admin
from .models import Note, Tag


@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    list_display = ["title", "owner", "is_pinned", "updated_at"]
    search_fields = ["title", "content"]


admin.site.register(Tag)