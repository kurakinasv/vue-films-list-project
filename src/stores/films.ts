import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { mockFilms } from '@/data/mockFilms';
import type { Film, FilmInput } from '@/types/film';

export const useFilmsStore = defineStore('films', () => {
  const films = ref<Film[]>([...mockFilms]);

  const totalCount = computed(() => films.value.length);
  const watchedCount = computed(() => films.value.filter((film) => film.watched).length);
  const averageRating = computed(() => {
    const ratings = films.value.map((film) => film.rating).filter((rating) => rating !== null);
    if (!ratings.length) {
      return null;
    }
    const sum = ratings.reduce((total, rating) => total + rating, 0);
    return Math.round((sum / ratings.length) * 10) / 10;
  });
  const filmById = computed(() => (id: number) => films.value.find((film) => film.id === id));

  function addFilm(input: FilmInput) {
    const id = Math.max(0, ...films.value.map((film) => film.id)) + 1;
    films.value.push({ ...input, id });
  }

  function updateFilm(id: number, input: FilmInput) {
    films.value = films.value.map((film) => (film.id === id ? { ...input, id } : film));
  }

  function removeFilm(id: number) {
    films.value = films.value.filter((film) => film.id !== id);
  }

  return {
    films,
    totalCount,
    watchedCount,
    averageRating,
    filmById,
    addFilm,
    updateFilm,
    removeFilm,
  };
});
