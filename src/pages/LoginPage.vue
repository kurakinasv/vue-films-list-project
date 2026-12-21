<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useNotify } from '@/composables/useNotify';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const { notifyError } = useNotify();

const username = ref('');
const password = ref('');

const requiredRules = [(val: string) => !!val || 'Обязательное поле'];

function onSubmit() {
  if (!authStore.login(username.value, password.value)) {
    notifyError('Неверный логин или пароль');
    return;
  }
  const redirect = route.query.redirect;
  void router.push(typeof redirect === 'string' ? redirect : { name: 'films' });
}
</script>

<template>
  <q-layout>
    <q-page-container>
      <q-page class="flex flex-center q-pa-md">
        <q-card style="width: 360px; max-width: 100%">
          <q-form @submit="onSubmit">
            <q-card-section class="text-h6">Вход</q-card-section>

            <q-card-section class="q-gutter-md">
              <q-input v-model="username" label="Логин" :rules="requiredRules" lazy-rules />
              <q-input
                v-model="password"
                type="password"
                label="Пароль"
                :rules="requiredRules"
                lazy-rules
              />
            </q-card-section>

            <q-card-actions align="right">
              <q-btn type="submit" color="primary" label="Войти" />
            </q-card-actions>
          </q-form>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
