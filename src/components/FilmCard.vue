<script setup lang="ts">
import type { Film } from '@/types/film';

defineProps<{
  film: Film;
}>();

const emit = defineEmits<{
  open: [film: Film];
  edit: [film: Film];
  delete: [film: Film];
}>();
</script>

<template>
  <q-card class="cursor-pointer" @click="emit('open', film)">
    <q-card-section>
      <div class="text-h6">{{ film.title }}</div>
      <div class="text-grey-7">{{ film.director }}, {{ film.year }}, {{ film.genre }}</div>
      <q-badge v-if="film.watched" class="q-mt-sm" color="positive" label="Просмотрен" />
    </q-card-section>

    <q-card-actions align="right">
      <q-btn flat round icon="edit" @click.stop="emit('edit', film)" />
      <q-btn flat round icon="delete" color="negative" @click.stop="emit('delete', film)" />
    </q-card-actions>
  </q-card>
</template>
