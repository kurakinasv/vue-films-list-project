import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/LoginPage.vue'),
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: { name: 'films' } },
      { path: 'films', name: 'films', component: () => import('@/pages/FilmsPage.vue') },
      {
        path: 'films/:id',
        name: 'film-details',
        component: () => import('@/pages/FilmDetailsPage.vue'),
      },
      { path: 'stats', name: 'stats', component: () => import('@/pages/StatsPage.vue') },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    name: 'not-found',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
];

export default routes;
