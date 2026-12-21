<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import { useRoute, useRouter } from 'vue-router';
import ErrorBanner from '@/components/ErrorBanner.vue';
import FilmFormDialog from '@/components/FilmFormDialog.vue';
import { useNotify } from '@/composables/useNotify';
import { useFilmsStore } from '@/stores/films';
import type { Film, FilmInput } from '@/types/film';

const $q = useQuasar();
const route = useRoute();
const router = useRouter();
const { notifySuccess, notifyError } = useNotify();
const filmsStore = useFilmsStore();
const { loading, error } = storeToRefs(filmsStore);

const film = computed(() => filmsStore.filmById(Number(route.params.id)));
const dialogOpen = ref(false);
const saving = ref(false);

onMounted(() => {
  void filmsStore.fetchFilms();
});

function goBack() {
  void router.push({ name: 'films' });
}

async function saveFilm(input: FilmInput) {
  if (!film.value) {
    return;
  }
  saving.value = true;
  try {
    await filmsStore.updateFilm(film.value.id, input);
    notifySuccess('Фильм изменён');
    dialogOpen.value = false;
  } catch {
    notifyError('Не удалось сохранить фильм');
  } finally {
    saving.value = false;
  }
}

async function deleteFilm(film: Film) {
  try {
    await filmsStore.removeFilm(film.id);
    notifySuccess('Фильм удалён');
    goBack();
  } catch {
    notifyError('Не удалось удалить фильм');
  }
}

function confirmDelete(film: Film) {
  $q.dialog({
    title: 'Удаление фильма',
    message: `Удалить фильм «${film.title}»?`,
    cancel: { label: 'Отмена', flat: true },
    ok: { label: 'Удалить', color: 'negative' },
    persistent: true,
  }).onOk(() => {
    void deleteFilm(film);
  });
}
</script>

<template>
  <q-page padding>
    <q-btn class="q-mb-md" flat icon="arrow_back" label="Назад" @click="goBack" />

    <div v-if="loading" class="flex flex-center q-pa-lg">
      <q-spinner size="lg" color="primary" />
    </div>

    <ErrorBanner v-else-if="error" :message="error" @retry="filmsStore.fetchFilms()" />

    <div v-else-if="film" class="row">
      <div class="col-12 col-md-8">
        <q-card>
          <q-card-section>
            <div class="text-h5">{{ film.title }}</div>
            <div class="text-grey-7">{{ film.director }}</div>
          </q-card-section>

          <q-list>
            <q-item>
              <q-item-section>
                <q-item-label caption>Жанр</q-item-label>
                <q-item-label>{{ film.genre }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label caption>Год</q-item-label>
                <q-item-label>{{ film.year }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label caption>Оценка</q-item-label>
                <q-item-label>{{ film.rating ?? '—' }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label caption>Просмотрен</q-item-label>
                <q-item-label>{{ film.watched ? 'Да' : 'Нет' }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item v-if="film.watchedAt">
              <q-item-section>
                <q-item-label caption>Дата просмотра</q-item-label>
                <q-item-label>{{ film.watchedAt }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>

          <q-card-actions align="right">
            <q-btn flat icon="edit" label="Редактировать" @click="dialogOpen = true" />
            <q-btn
              flat
              icon="delete"
              color="negative"
              label="Удалить"
              @click="confirmDelete(film)"
            />
          </q-card-actions>
        </q-card>
      </div>

      <FilmFormDialog v-model="dialogOpen" :film="film" :saving="saving" @save="saveFilm" />
    </div>

    <div v-else>
      <div class="text-h6 q-mb-sm">Фильм не найден</div>
      <router-link :to="{ name: 'films' }">Вернуться к списку</router-link>
    </div>
  </q-page>
</template>
