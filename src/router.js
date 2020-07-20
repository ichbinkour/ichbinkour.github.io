import Vue from 'vue'
import Router from 'vue-router'

// PAGES
import MainLayout from "./pages/MainLayout.vue"

// VIEWS
import AboutMe from './views/AboutMe.vue'


Vue.use(Router)

export default new Router({
  mode: 'history',
  base: process.env.BASE_URL,
  routes: [{
    path: '/',
    component: MainLayout,
    children: [{
        path: '',
        name: 'AboutMe',
        component: AboutMe
      },
      {
        path: 'lol',
        name: 'lol',
        component: AboutMe
      }
    ]
  }, ]
})
