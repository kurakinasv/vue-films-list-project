<script setup lang="ts">
import { computed, ref } from 'vue';
import FilmCard from '@/components/FilmCard.vue';
import FilmFormDialog from '@/components/FilmFormDialog.vue';
import { useNotify } from '@/composables/useNotify';
import { mockFilms } from '@/data/mockFilms';
import type { Film, FilmInput } from '@/types/film';

const { notifySuccess } = useNotify();

const films = ref<Film[]>([...mockFilms]);
const watchedCount = computed(() => films.value.filter((film) => film.watched).length);
const dialogOpen = ref(false);
const editingFilm = ref<Film | null>(null);

function openCreate() {
  editingFilm.value = null;
  dialogOpen.value = true;
}

function openEdit(film: Film) {
  editingFilm.value = film;
  dialogOpen.value = true;
}

function saveFilm(input: FilmInput) {
  if (editingFilm.value) {
    const id = editingFilm.value.id;
    films.value = films.value.map((film) => (film.id === id ? { ...input, id } : film));
    notifySuccess('Фильм изменён');
  } else {
    const id = Math.max(0, ...films.value.map((film) => film.id)) + 1;
    films.value.push({ ...input, id });
    notifySuccess('Фильм добавлен');
  }

  dialogOpen.value = false;
}

function deleteFilm(film: Film) {
  films.value = films.value.filter((item) => item.id !== film.id);
}
</script>

<template>
  <q-page padding>
    <div class="row items-center q-mb-md">
      <div class="text-h5">Фильмы</div>
      <q-space />
      <q-btn color="primary" icon="add" label="Добавить фильм" @click="openCreate" />
    </div>

    <div class="q-mb-md text-grey-7">Просмотрено: {{ watchedCount }} из {{ films.length }}</div>

    <div class="row q-col-gutter-md">
      <div v-for="film in films" :key="film.id" class="col-12 col-sm-6 col-md-4">
        <FilmCard :film="film" @edit="openEdit" @delete="deleteFilm" />
      </div>
    </div>

    <FilmFormDialog v-model="dialogOpen" :film="editingFilm" @save="saveFilm" />
  </q-page>
</template>
