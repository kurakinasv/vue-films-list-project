<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import ErrorBanner from '@/components/ErrorBanner.vue';
import FilmFormDialog from '@/components/FilmFormDialog.vue';
import FilmsTable from '@/components/FilmsTable.vue';
import { useFilmDelete } from '@/composables/useFilmDelete';
import { useNotify } from '@/composables/useNotify';
import { useFilmsStore } from '@/stores/films';
import type { Film, FilmInput } from '@/types/film';

const router = useRouter();
const { notifySuccess, notifyError } = useNotify();
const { confirmDelete } = useFilmDelete();

const filmsStore = useFilmsStore();
const { films, loading, error, totalCount, watchedCount } = storeToRefs(filmsStore);

const search = ref('');
const dialogOpen = ref(false);
const editingFilm = ref<Film | null>(null);
const saving = ref(false);

onMounted(() => {
  void filmsStore.fetchFilms();
});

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

async function saveFilm(input: FilmInput) {
  saving.value = true;
  try {
    if (editingFilm.value) {
      await filmsStore.updateFilm(editingFilm.value.id, input);
      notifySuccess('Фильм изменён');
    } else {
      await filmsStore.addFilm(input);
      notifySuccess('Фильм добавлен');
    }
    dialogOpen.value = false;
  } catch {
    notifyError('Не удалось сохранить фильм');
  } finally {
    saving.value = false;
  }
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

    <ErrorBanner v-if="error" :message="error" @retry="filmsStore.fetchFilms()" />

    <FilmsTable
      v-else
      :films="films"
      :loading="loading"
      :filter="search"
      @open="openDetails"
      @edit="openEdit"
      @delete="confirmDelete"
    />

    <FilmFormDialog v-model="dialogOpen" :film="editingFilm" :saving="saving" @save="saveFilm" />
  </q-page>
</template>
