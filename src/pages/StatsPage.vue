<script setup lang="ts">
import StatCard from '@/components/StatCard.vue';
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Статистика</div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-sm-6 col-md-4">
        <StatCard label="Всего фильмов" value="—" />
      </div>
      <div class="col-12 col-sm-6 col-md-4">
        <StatCard label="Просмотрено" value="—" />
      </div>
      <div class="col-12 col-sm-6 col-md-4">
        <StatCard label="Средняя оценка" value="—" />
      </div>
    </div>
  </q-page>
</template>
