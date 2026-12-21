<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import ErrorBanner from '@/components/ErrorBanner.vue';
import StatCard from '@/components/StatCard.vue';
import { useFilmsStore } from '@/stores/films';

const filmsStore = useFilmsStore();
const { loading, error, totalCount, watchedCount, averageRating } = storeToRefs(filmsStore);

onMounted(() => {
  void filmsStore.fetchFilms();
});
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Статистика</div>

    <div v-if="loading" class="flex flex-center q-pa-lg">
      <q-spinner size="lg" color="primary" />
    </div>

    <ErrorBanner v-else-if="error" :message="error" @retry="filmsStore.fetchFilms()" />

    <div v-else class="row q-col-gutter-md">
      <div class="col-12 col-sm-6 col-md-4">
        <StatCard label="Всего фильмов" :value="totalCount" />
      </div>
      <div class="col-12 col-sm-6 col-md-4">
        <StatCard label="Просмотрено" :value="watchedCount" />
      </div>
      <div class="col-12 col-sm-6 col-md-4">
        <StatCard label="Средняя оценка" :value="averageRating ?? '—'" />
      </div>
    </div>
  </q-page>
</template>
