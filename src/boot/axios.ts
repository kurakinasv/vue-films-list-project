import { defineBoot } from '#q-app';
import axios, { type AxiosInstance } from 'axios';

declare module 'vue' {
  interface ComponentCustomProperties {
    $api: AxiosInstance;
  }
}

const api = axios.create({ baseURL: 'http://localhost:3000' });

export default defineBoot(({ app }) => {
  app.config.globalProperties.$api = api;
});

export { api };
