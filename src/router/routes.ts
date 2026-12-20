import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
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
