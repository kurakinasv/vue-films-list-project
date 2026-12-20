<script setup lang="ts">
import { computed, ref } from 'vue';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import FilmFormDialog from '@/components/FilmFormDialog.vue';
import FilmsTable from '@/components/FilmsTable.vue';
import { useNotify } from '@/composables/useNotify';
import { mockFilms } from '@/data/mockFilms';
import type { Film, FilmInput } from '@/types/film';

const $q = useQuasar();
const router = useRouter();
const { notifySuccess } = useNotify();

const films = ref<Film[]>([...mockFilms]);
const watchedCount = computed(() => films.value.filter((film) => film.watched).length);
const search = ref('');
const dialogOpen = ref(false);
const editingFilm = ref<Film | null>(null);

function openDetails(film: Film) {
  void router.push({ name: 'film-details', params: { id: film.id } });
}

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

function confirmDelete(film: Film) {
  $q.dialog({
    title: 'Удаление фильма',
    message: `Удалить фильм «${film.title}»?`,
    cancel: { label: 'Отмена', flat: true },
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(() => {
    films.value = films.value.filter((item) => item.id !== film.id);
    notifySuccess('Фильм удалён');
  });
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

    <q-input v-model="search" class="q-mb-md" outlined dense placeholder="Поиск">
      <template #prepend>
        <q-icon name="search" />
      </template>
    </q-input>

    <FilmsTable
      :films="films"
      :filter="search"
      @open="openDetails"
      @edit="openEdit"
      @delete="confirmDelete"
    />

    <FilmFormDialog v-model="dialogOpen" :film="editingFilm" @save="saveFilm" />
  </q-page>
</template>
