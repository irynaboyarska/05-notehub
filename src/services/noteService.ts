import axios from "axios";
import type { Note } from "../types/note";

interface FetchNotesResponse{
    notes: Note[];
    totalPages: number;
}

interface CreateNoteRequest {
  title: string;
  content: string;
  tag: string;
}

 export const fetchNotes = async (page: number, perPage: number, search?: string): Promise<FetchNotesResponse> => {
    const response = await axios.get<FetchNotesResponse>(`https://notehub-public.goit.study/api/notes`, {
        params: {
            page,
            perPage,
            search,
        },

        headers: {
            Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
        }
    });
    return response.data;
}

export const createNote = async (note: CreateNoteRequest): Promise<Note> => {
  const response = await axios.post<Note>(
    "https://notehub-public.goit.study/api/notes",
    note,
    {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
      },
    },
  );

  return response.data;
};

export const deleteNote = async(id: string): Promise<Note> => {
    const response = await axios.delete<Note>(`https://notehub-public.goit.study/api/notes/${id}`, {
        headers: {
            Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
        }
    })

    return response.data
}