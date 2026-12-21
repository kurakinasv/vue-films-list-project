import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import * as filmsApi from '@/services/filmsApi';
import type { Film, FilmInput } from '@/types/film';

export const useFilmsStore = defineStore('films', () => {
  const films = ref<Film[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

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

  async function fetchFilms() {
    loading.value = true;
    error.value = null;
    try {
      films.value = await filmsApi.getFilms();
    } catch {
      error.value = 'Не удалось загрузить фильмы';
    } finally {
      loading.value = false;
    }
  }

  async function addFilm(input: FilmInput) {
    const film = await filmsApi.createFilm(input);
    films.value.push(film);
  }

  async function updateFilm(id: number, input: FilmInput) {
    const updatedFilm = await filmsApi.updateFilm(id, input);
    films.value = films.value.map((film) => (film.id === id ? updatedFilm : film));
  }

  async function removeFilm(id: number) {
    await filmsApi.deleteFilm(id);
    films.value = films.value.filter((film) => film.id !== id);
  }

  return {
    films,
    loading,
    error,
    totalCount,
    watchedCount,
    averageRating,
    filmById,
    fetchFilms,
    addFilm,
    updateFilm,
    removeFilm,
  };
});
