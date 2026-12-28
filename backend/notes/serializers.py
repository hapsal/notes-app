from rest_framework import serializers
from .models import Note, Tag

class NoteSerializer(serializers.ModelSerializer):
    tags = serializers.SerializerMethodField()
    tag_names = serializers.ListField(
        child=serializers.CharField(max_length=50), write_only=True, required=False
    )

    class Meta:
        model = Note
        fields = ["id", "title", "content", "is_pinned", "tags", "tag_names",
                  "created_at", "updated_at"]
        read_only_fields = ["created_at", "updated_at"]

    def get_tags(self, obj):
        return [tag.name for tag in obj.tags.all()]

    def _set_tags(self, note, names):
        user = self.context["request"].user
        tags = []
        for name in names:
            clean = name.strip().lower()
            if clean:
                tag, _ = Tag.objects.get_or_create(owner=user, name=clean)
                tags.append(tag)
        note.tags.set(tags)

    def create(self, validated_data):
        names = validated_data.pop("tag_names", [])
        note = Note.objects.create(**validated_data)
        self._set_tags(note, names)
        return note

    def update(self, instance, validated_data):
        names = validated_data.pop("tag_names", None)
        instance = super().update(instance, validated_data)
        if names is not None:
            self._set_tags(instance, names)
        return instance