<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import FilmFormDialog from '@/components/FilmFormDialog.vue';
import FilmsTable from '@/components/FilmsTable.vue';
import { useNotify } from '@/composables/useNotify';
import { useFilmsStore } from '@/stores/films';
import type { Film, FilmInput } from '@/types/film';

const $q = useQuasar();
const router = useRouter();
const { notifySuccess } = useNotify();

const filmsStore = useFilmsStore();
const { films, totalCount, watchedCount } = storeToRefs(filmsStore);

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
    filmsStore.updateFilm(editingFilm.value.id, input);
    notifySuccess('Фильм изменён');
  } else {
    filmsStore.addFilm(input);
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
    filmsStore.removeFilm(film.id);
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

    <div class="q-mb-md text-grey-7">Просмотрено: {{ watchedCount }} из {{ totalCount }}</div>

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
