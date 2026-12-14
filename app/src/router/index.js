import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('../views/pages/dashboard.vue'),
    meta: { guest: true },
  },
  {
    path: '/menu-list',
    name: 'menuList',
    component: () => import('../views/pages/menuList.vue'),
    meta: { guest: true },
  },
  {
    path: '/add-dish',
    name: 'addDish',
    component: () => import('../views/pages/addDish.vue'),
    meta: { guest: true },
  },
  {
    path: '/edit-dish/:id',
    name: 'editDish',
    component: () => import('../views/pages/editDish.vue'),
    meta: { guest: true },
  },
  {
    path: '/menu',
    name: 'menu',
    component: () => import('../views/pages/menu.vue'),
    meta: { guest: true },
  },

];

const router = new Router({
  mode: "hash",
  base: import.meta.env.BASE_URL,
  routes,
});





export default router;