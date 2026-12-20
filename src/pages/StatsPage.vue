<script setup lang="ts">
import { storeToRefs } from 'pinia';
import StatCard from '@/components/StatCard.vue';
import { useFilmsStore } from '@/stores/films';

const { totalCount, watchedCount, averageRating } = storeToRefs(useFilmsStore());
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Статистика</div>

    <div class="row q-col-gutter-md">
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
