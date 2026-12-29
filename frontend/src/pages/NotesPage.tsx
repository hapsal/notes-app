import { useState } from "react";
import { Link } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteNote, fetchNotes } from "../api/notes";
import { useAuth } from "../auth/AuthContext";

export default function NotesPage() {
  const { logout } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  const { data: notes, isLoading, isError } = useQuery({
    queryKey: ["notes", search],
    queryFn: () => fetchNotes(search),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notes"] }),
  });

return (
  <main className="container">
    <header className="topbar">
      <h1>My Notes</h1>
      <div className="topbar-actions">
        <Link to="/notes/new" className="btn btn-primary">+ New note</Link>
        <button className="btn btn-secondary" onClick={logout}>Log out</button>
      </div>
    </header>

    <input className="search" type="search" placeholder="Search notes…"
           value={search} onChange={(e) => setSearch(e.target.value)} />

    {isLoading && <p className="status">Loading…</p>}
    {isError && <p className="error" role="alert">Could not load notes. Try again.</p>}
    {notes?.length === 0 && (
      <p className="status">No notes found. Create your first one!</p>
    )}

    <ul className="notes-grid">
      {notes?.map((note) => (
        <li key={note.id} className={note.is_pinned ? "note-card pinned" : "note-card"}>
          <Link to={`/notes/${note.id}`} className="note-title">
            {note.is_pinned && "📌 "}{note.title}
          </Link>

          {note.content && <p className="note-preview">{note.content}</p>}

          {note.tags.length > 0 && (
            <div className="tags">
              {note.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
          )}

          <div className="note-footer">
            <span>{new Date(note.updated_at).toLocaleDateString()}</span>
            <button
              className="btn btn-danger"
              onClick={() => confirm("Delete this note?") && deleteMutation.mutate(note.id)}
              disabled={deleteMutation.isPending}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  </main>
);
}