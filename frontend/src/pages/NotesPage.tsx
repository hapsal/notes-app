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
    <main>
      <header>
        <h1>My Notes</h1>
        <Link to="/notes/new">+ New note</Link>
        <button onClick={logout}>Log out</button>
      </header>

      <input placeholder="Search notes…" value={search}
             onChange={(e) => setSearch(e.target.value)} />

      {isLoading && <p>Loading…</p>}
      {isError && <p role="alert">Could not load notes. Try again.</p>}
      {notes?.length === 0 && <p>No notes found. Create your first one!</p>}

      <ul>
        {notes?.map((note) => (
          <li key={note.id}>
            <Link to={`/notes/${note.id}`}>
              {note.is_pinned && "📌 "}{note.title}
            </Link>
            {note.tags.length > 0 && <small> — {note.tags.join(", ")}</small>}
            <button
              onClick={() => confirm("Delete this note?") && deleteMutation.mutate(note.id)}
              disabled={deleteMutation.isPending}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}