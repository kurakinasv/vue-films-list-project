<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { mockFilms } from '@/data/mockFilms';

const route = useRoute();
const router = useRouter();

const film = computed(() => mockFilms.find((item) => item.id === Number(route.params.id)));

function goBack() {
  void router.push({ name: 'films' });
}
</script>

<template>
  <q-page padding>
    <q-btn class="q-mb-md" flat icon="arrow_back" label="Назад" @click="goBack" />

    <div v-if="film" class="row">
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
        </q-card>
      </div>
    </div>

    <div v-else>
      <div class="text-h6 q-mb-sm">Фильм не найден</div>
      <router-link :to="{ name: 'films' }">Вернуться к списку</router-link>
    </div>
  </q-page>
</template>
