import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/Login.vue'
import AuthorsView from '@/views/AuthorsView.vue'
import PostsView from '@/views/PostsView.vue'
import SinglePostView from '@/views/SinglePostView.vue'
import NotFound from '@/views/NotFound.vue'
import { useAuthStore } from '@/store/AuthStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
        path: '/',
        children:[
          {
            path: '',
            name: 'posts',
            component: PostsView,
            alias: ['/posts']
          },
          {
            path: '/post/:id',
            name: 'singlepost',
            component: SinglePostView
          }
        ]
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
        path: '/authors',
        name: 'authors',
        component: AuthorsView
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound
    }
  ]
})
router.beforeEach((to, from) => {
const authStore = useAuthStore();

  if(authStore.isLoggedIn() && to.name === 'login'){
    return{ name: 'posts' }
  }
})

export default router