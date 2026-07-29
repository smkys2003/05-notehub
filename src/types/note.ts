export interface Note {
  id: string;
  title: string;
  content: string;
  tag: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  total: number;
  page: number;
}
