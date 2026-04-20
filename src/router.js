import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      redirect:'/index'
    },
    {
      path: '/index',
      name: 'index',
      component: () => import('./views/Home.vue'),
      children:[
        {
          path:"/index/songsheet",
          component: () => import('./views/HotSongSheet.vue')
        }
      ]
    },
    {
      path:'/singerlist',
      name:'singerlist',
      component: () => import('./views/SIngerlist.vue'),
      children:[
        {
          path:'/singerlist/singer/:id',
          name:'singer',
          component:() => import('./views/Singer.vue')
        }
      ]
    },
    {
      path:'/toplists',
      name:'toplists',
      component:() => import('./views/Toplists.vue'),
      children:[
        {
          path:'/toplists/toplist/:id',
          name:'toplist',
          component:() => import('./views/Toplist.vue')
        }
      ]
    },
    {
      path:'/search',
      name:'search',
      component:() => import('./views/Search.vue')
    },
    {
      path:'/album/:id',
      name:'album',
      component:() => import('./views/Album.vue')
    },
    {
      path:'/user',
      name:'user',
      component:() => import('./views/User.vue')
    },
    {
      path:'/login',
      name:'login',
      component:() => import('./views/Login.vue')
    },
    {
      path:'/register',
      name:'register',
      component:() => import('./views/Register.vue')
    },
    {
      path:'/statistics',
      name:'statistics',
      component:() => import('./views/Statistics.vue')
    },
    {
      path:'/children',
      name:'children',
      component:() => import('./views/Children.vue'),
      children:[
        {
          path:'/children/song',
          name:'childrenSong',
          component:() => import('./views/ChildrenSong.vue')
        },
        {
          path:'/children/story',
          name:'childrenStory',
          component:() => import('./views/ChildrenStory.vue')
        },
        {
          path:'/children/guoxue',
          name:'childrenGuoxue',
          component:() => import('./views/ChildrenGuoxue.vue')
        },
        {
          path:'/children/animation',
          name:'childrenAnimation',
          component:() => import('./views/ChildrenAnimation.vue')
        }
      ]
    }
  ]
})
