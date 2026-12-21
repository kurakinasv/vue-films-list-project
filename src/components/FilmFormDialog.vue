<script setup lang="ts">
import { ref } from 'vue';
import type { Film, FilmInput } from '@/types/film';

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    film?: Film | null;
    saving?: boolean;
  }>(),
  {
    film: null,
    saving: false,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  save: [input: FilmInput];
}>();

const form = ref<FilmInput>(emptyForm());
const currentYear = new Date().getFullYear();

const titleRules = [
  (val: string) => !!val.trim() || 'Введите название',
  (val: string) => val.length <= 100 || 'Не больше 100 символов',
];
const directorRules = [(val: string) => !!val.trim() || 'Введите режиссёра'];
const yearRules = [
  (val: number) => Number.isInteger(val) || 'Введите год целым числом',
  (val: number) => (val >= 1895 && val <= currentYear) || `Год от 1895 до ${currentYear}`,
];

function emptyForm(): FilmInput {
  return {
    title: '',
    director: '',
    genre: 'Драма',
    year: new Date().getFullYear(),
    rating: null,
    watched: false,
    watchedAt: null,
  };
}

function fillForm() {
  form.value = props.film ? { ...props.film } : emptyForm();
}
</script>

<template>
  <q-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    @before-show="fillForm"
  >
    <q-card style="width: 500px; max-width: 90vw">
      <q-form @submit="emit('save', { ...form })">
        <q-card-section class="text-h6">
          {{ film ? 'Редактировать фильм' : 'Новый фильм' }}
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="form.title" label="Название" :rules="titleRules" lazy-rules />
          <q-input v-model="form.director" label="Режиссёр" :rules="directorRules" lazy-rules />
          <q-input
            v-model.number="form.year"
            type="number"
            label="Год"
            :rules="yearRules"
            lazy-rules
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat label="Отмена" />
          <q-btn type="submit" color="primary" label="Сохранить" :loading="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
