import { api } from "./client";

export type Note = {
  id: number;
  title: string;
  content: string;
  is_pinned: boolean;
  tags: string[];
  created_at: string;
  updated_at: string;
};

export type NoteInput = {
  title: string;
  content: string;
  is_pinned?: boolean;
  tag_names?: string[];
};

type Paginated<T> = { count: number; next: string | null; previous: string | null; results: T[] };

export async function fetchNotes(search: string): Promise<Note[]> {
  const { data } = await api.get<Paginated<Note>>("/notes/", {
    params: search ? { search } : {},
  });
  return data.results;
}

export async function fetchNote(id: number): Promise<Note> {
  const { data } = await api.get<Note>(`/notes/${id}/`);
  return data;
}

export async function createNote(input: NoteInput): Promise<Note> {
  const { data } = await api.post<Note>("/notes/", input);
  return data;
}

export async function updateNote(id: number, input: Partial<NoteInput>): Promise<Note> {
  const { data } = await api.patch<Note>(`/notes/${id}/`, input);
  return data;
}

export async function deleteNote(id: number): Promise<void> {
  await api.delete(`/notes/${id}/`);
}