import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

const STORAGE_KEY = 'films-username';
const DEMO_USERNAME = 'user';
const DEMO_PASSWORD = 'user123qwe';

export const useAuthStore = defineStore('auth', () => {
  const username = ref<string | null>(localStorage.getItem(STORAGE_KEY));

  const isAuthenticated = computed(() => !!username.value);

  function login(name: string, password: string) {
    if (name !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
      return false;
    }
    username.value = name;
    localStorage.setItem(STORAGE_KEY, name);
    return true;
  }

  function logout() {
    username.value = null;
    localStorage.removeItem(STORAGE_KEY);
  }

  return { username, isAuthenticated, login, logout };
});
