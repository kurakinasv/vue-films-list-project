export interface Film {
  id: number;
  title: string;
  director: string;
  genre: string;
  year: number;
  rating: number | null;
  watched: boolean;
  watchedAt: string | null;
}

export type FilmInput = Omit<Film, 'id'>;
