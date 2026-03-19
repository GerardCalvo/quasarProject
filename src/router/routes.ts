import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/LoginPage.vue') },
      { path: '/register', component: () => import('pages/RegisterPage.vue') },
      { path: 'teams', component: () => import('pages/ResourceListPage.vue') },
      { path: 'team/:id', component: () => import('pages/TeamDetail.vue') }
    ]
  }
]

export default routes