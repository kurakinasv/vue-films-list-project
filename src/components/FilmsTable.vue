<script setup lang="ts">
import type { QTableColumn } from 'quasar';
import FilmCard from '@/components/FilmCard.vue';
import type { Film } from '@/types/film';

withDefaults(
  defineProps<{
    films: Film[];
    loading?: boolean;
    filter?: string;
  }>(),
  {
    loading: false,
    filter: '',
  },
);

const emit = defineEmits<{
  open: [film: Film];
  edit: [film: Film];
  delete: [film: Film];
}>();

const columns: QTableColumn<Film>[] = [
  { name: 'title', label: 'Название', field: 'title', align: 'left', sortable: true },
  { name: 'director', label: 'Режиссёр', field: 'director', align: 'left' },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left' },
  { name: 'year', label: 'Год', field: 'year', sortable: true },
  {
    name: 'rating',
    label: 'Оценка',
    field: 'rating',
    sortable: true,
    format: (val: number | null) => (val ? String(val) : '—'),
  },
  { name: 'watched', label: 'Просмотрен', field: 'watched', align: 'center' },
  { name: 'actions', label: '', field: 'id', align: 'right' },
];

function onRowClick(_event: Event, film: Film) {
  emit('open', film);
}
</script>

<template>
  <q-table
    :rows="films"
    :columns="columns"
    row-key="id"
    :loading="loading"
    :filter="filter"
    :pagination="{ rowsPerPage: 5 }"
    :rows-per-page-options="[5, 10, 0]"
    :grid="$q.screen.lt.md"
    @row-click="onRowClick"
  >
    <template #body-cell-watched="props">
      <q-td :props="props">
        <q-badge
          :color="props.row.watched ? 'positive' : 'grey'"
          :label="props.row.watched ? 'Да' : 'Нет'"
        />
      </q-td>
    </template>

    <template #body-cell-actions="props">
      <q-td :props="props">
        <q-btn flat round icon="edit" @click.stop="emit('edit', props.row)" />
        <q-btn flat round icon="delete" color="negative" @click.stop="emit('delete', props.row)" />
      </q-td>
    </template>

    <template #item="props">
      <div class="col-12 col-sm-6 q-pa-sm">
        <FilmCard
          :film="props.row"
          @open="emit('open', $event)"
          @edit="emit('edit', $event)"
          @delete="emit('delete', $event)"
        />
      </div>
    </template>
  </q-table>
</template>
