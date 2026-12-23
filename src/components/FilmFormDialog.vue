<script setup lang="ts">
import { ref } from 'vue';
import { date } from 'quasar';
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

const DATE_FORMAT = 'YYYY/MM/DD';

const genres = ['Драма', 'Комедия', 'Фантастика', 'Триллер', 'Мультфильм', 'Документальный'];

const form = ref<FilmInput>(emptyForm());
const currentYear = new Date().getFullYear();

const titleRules = [
  (val: string) => !!val.trim() || 'Введите название',
  (val: string) => val.length <= 100 || 'Не больше 100 символов',
];
const directorRules = [(val: string) => !!val.trim() || 'Введите режиссёра'];
const genreRules = [(val: string) => !!val || 'Выберите жанр'];
const yearRules = [
  (val: number) => Number.isInteger(val) || 'Введите год целым числом',
  (val: number) => (val >= 1895 && val <= currentYear) || `Год от 1895 до ${currentYear}`,
];
const ratingRules = [
  (val: number | null) =>
    !val || (Number.isInteger(val) && val >= 1 && val <= 10) || 'Оценка — целое число от 1 до 10',
];
const watchedAtRules = [
  (val: string | null) => !!val || 'Укажите дату просмотра',
  (val: string) => isRealDate(val) || 'Введите существующую дату в формате ГГГГ/ММ/ДД',
  (val: string) =>
    Number(val.slice(0, 4)) >= form.value.year ||
    'Дата просмотра не может быть раньше года выхода фильма',
];

function isRealDate(val: string) {
  return date.formatDate(date.extractDate(val, DATE_FORMAT), DATE_FORMAT) === val;
}

function emptyForm(): FilmInput {
  return {
    title: '',
    director: '',
    genre: '',
    year: new Date().getFullYear(),
    rating: null,
    watched: false,
    watchedAt: null,
  };
}

function fillForm() {
  form.value = props.film ? { ...props.film } : emptyForm();
}

function onWatchedChange(watched: boolean) {
  if (!watched) {
    form.value.watchedAt = null;
  }
}

function onSubmit() {
  emit('save', {
    ...form.value,
    rating: form.value.rating || null,
  });
}
</script>

<template>
  <q-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    @before-show="fillForm"
  >
    <q-card style="width: 600px; max-width: 90vw">
      <q-form @submit="onSubmit">
        <q-card-section class="text-h6">
          {{ film ? 'Редактировать фильм' : 'Новый фильм' }}
        </q-card-section>

        <q-card-section class="row q-col-gutter-md">
          <div class="col-12">
            <q-input v-model="form.title" label="Название" :rules="titleRules" lazy-rules />
          </div>
          <div class="col-12 col-sm-6">
            <q-input v-model="form.director" label="Режиссёр" :rules="directorRules" lazy-rules />
          </div>
          <div class="col-12 col-sm-6">
            <q-select
              v-model="form.genre"
              :options="genres"
              label="Жанр"
              :rules="genreRules"
              lazy-rules
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              v-model.number="form.year"
              type="number"
              label="Год"
              :rules="yearRules"
              lazy-rules
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              v-model.number="form.rating"
              type="number"
              label="Оценка (1–10)"
              :rules="ratingRules"
              lazy-rules
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-toggle
              v-model="form.watched"
              label="Просмотрен"
              @update:model-value="onWatchedChange"
            />
          </div>
          <div v-if="form.watched" class="col-12 col-sm-6">
            <q-input
              v-model="form.watchedAt"
              label="Дата просмотра"
              mask="date"
              :rules="watchedAtRules"
              lazy-rules
            >
              <template #append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                    <q-date v-model="form.watchedAt">
                      <div class="row items-center justify-end">
                        <q-btn v-close-popup label="Закрыть" color="primary" flat />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat label="Отмена" />
          <q-btn type="submit" color="primary" label="Сохранить" :loading="saving" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>
