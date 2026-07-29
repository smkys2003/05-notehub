import { api } from "./api";
import type { Note } from "../types/note";

export interface FetchNotesResponse {
  notes: Note[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

export interface FetchNotesParams {
  page: number;
  perPage?: number;
  search?: string;
}

export const fetchNotes = async ({
  page,
  perPage = 12,
  search = "",
}: FetchNotesParams): Promise<FetchNotesResponse> => {
  const response = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      ...(search && { search: search }),
    },
  });
  return response.data;
};

export const createNote = async (noteData: Omit<Note, "id">): Promise<Note> => {
  const response = await api.post<Note>("/notes", noteData);
  return response.data;
};

export const deleteNote = async (
  id: string,
): Promise<{ id: string; message: string }> => {
  const response = await api.delete<{ id: string; message: string }>(
    `/notes/${id}`,
  );
  return response.data;
};
