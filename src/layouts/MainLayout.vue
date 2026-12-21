<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const $q = useQuasar();
const router = useRouter();
const authStore = useAuthStore();
const { username } = storeToRefs(authStore);

const drawerOpen = ref(false);

function toggleDark() {
  $q.dark.set(!$q.dark.isActive);
  localStorage.setItem('films-dark', String($q.dark.isActive));
}

function logout() {
  authStore.logout();
  void router.push({ name: 'login' });
}
</script>

<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Меню" @click="drawerOpen = !drawerOpen" />
        <q-toolbar-title>Мои фильмы</q-toolbar-title>
        <q-btn
          flat
          dense
          round
          :icon="$q.dark.isActive ? 'light_mode' : 'dark_mode'"
          aria-label="Сменить тему"
          @click="toggleDark"
        />
        <div class="gt-xs q-mx-sm">{{ username }}</div>
        <q-btn flat dense icon="logout" label="Выйти" no-caps @click="logout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawerOpen" show-if-above bordered>
      <q-list>
        <q-item clickable :to="{ name: 'films' }">
          <q-item-section avatar>
            <q-icon name="movie" />
          </q-item-section>
          <q-item-section>Фильмы</q-item-section>
        </q-item>

        <q-item clickable :to="{ name: 'stats' }">
          <q-item-section avatar>
            <q-icon name="bar_chart" />
          </q-item-section>
          <q-item-section>Статистика</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
