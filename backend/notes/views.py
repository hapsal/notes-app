from django.contrib.postgres.search import SearchQuery, SearchVector
from rest_framework import viewsets
from .models import Note
from .serializers import NoteSerializer

class NoteViewSet(viewsets.ModelViewSet):
    serializer_class = NoteSerializer

    def get_queryset(self):
        qs = Note.objects.filter(owner=self.request.user).prefetch_related("tags")

        search = self.request.query_params.get("search")
        if search:
            qs = qs.annotate(
                search=SearchVector("title", "content")
            ).filter(search=SearchQuery(search))

        tag = self.request.query_params.get("tag")
        if tag:
            qs = qs.filter(tags__name=tag.lower())

        return qs

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)