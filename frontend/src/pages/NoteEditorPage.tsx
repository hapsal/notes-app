import { useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createNote, fetchNote, updateNote, type Note, type NoteInput } from "../api/notes";
import { Link } from "react-router";

export default function NoteEditorPage() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: note, isLoading, isError } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNote(Number(id)),
    enabled: !isNew,
  });

  const saveMutation = useMutation({
    mutationFn: (input: NoteInput) => (isNew ? createNote(input) : updateNote(Number(id), input)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      navigate("/");
    },
  });

  if (!isNew && isLoading) return <p className="status">Loading…</p>;
if (isError) return <p className="status">Note not found.</p>;

return (
  <main className="container">
    <header className="topbar">
      <h1>{isNew ? "New note" : "Edit note"}</h1>
    </header>
    <NoteForm initial={note} isSaving={saveMutation.isPending}
              onSave={(input) => saveMutation.mutate(input)} />
    {saveMutation.isError && (
      <p className="error" role="alert">Saving failed. Please try again.</p>
    )}
  </main>
);
}

function NoteForm({ initial, onSave, isSaving }: {
  initial?: Note;
  onSave: (input: NoteInput) => void;
  isSaving: boolean;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [tags, setTags] = useState(initial?.tags.join(", ") ?? "");
  const [isPinned, setIsPinned] = useState(initial?.is_pinned ?? false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSave({
      title,
      content,
      is_pinned: isPinned,
      tag_names: tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
  }

return (
  <form className="editor" onSubmit={handleSubmit}>
    <input className="title-input" placeholder="Title" value={title}
           onChange={(e) => setTitle(e.target.value)} required />
    <textarea placeholder="Write your note…" rows={14} value={content}
              onChange={(e) => setContent(e.target.value)} />
    <input placeholder="Tags, comma separated (e.g. work, ideas)" value={tags}
           onChange={(e) => setTags(e.target.value)} />
    <label className="checkbox-label">
      <input type="checkbox" checked={isPinned}
             onChange={(e) => setIsPinned(e.target.checked)} />
      Pin this note
    </label>
    <div className="editor-actions">
      <Link to="/" className="btn btn-secondary">Cancel</Link>
      <button className="btn btn-primary" disabled={isSaving}>
        {isSaving ? "Saving…" : "Save"}
      </button>
    </div>
  </form>
);
}