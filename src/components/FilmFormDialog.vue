<script setup lang="ts">
import { ref } from 'vue';
import type { Film, FilmInput } from '@/types/film';

const props = defineProps<{
  modelValue: boolean;
  film?: Film | null;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  save: [input: FilmInput];
}>();

const form = ref<FilmInput>(emptyForm());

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
          <q-input v-model="form.title" label="Название" />
          <q-input v-model="form.director" label="Режиссёр" />
          <q-input v-model.number="form.year" type="number" label="Год" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat label="Отмена" />
          <q-btn type="submit" color="primary" label="Сохранить" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
