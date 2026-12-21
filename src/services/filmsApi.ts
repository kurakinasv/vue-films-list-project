import { api } from '@/boot/axios';
import type { Film, FilmInput } from '@/types/film';

export async function getFilms(): Promise<Film[]> {
  const response = await api.get<Film[]>('/films');
  return response.data;
}

export async function createFilm(input: FilmInput): Promise<Film> {
  const response = await api.post<Film>('/films', input);
  return response.data;
}

export async function updateFilm(id: number, changes: Partial<FilmInput>): Promise<Film> {
  const response = await api.patch<Film>(`/films/${id}`, changes);
  return response.data;
}

export async function deleteFilm(id: number): Promise<void> {
  await api.delete(`/films/${id}`);
}
