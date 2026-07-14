import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layout/AppLayout.vue'
// import AuthLayout from '../layouts/AuthLayout.vue'
import NProgress from '../../plugins/nprogress.js'

const routes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/modules/dashboard/views/DashboardView.vue'),
        meta:      { topbar: 'Dashboard'},
      },
      {
        path: 'pendaftaran',
        name: 'pendaftaran',
        component: () => import('@/modules/pendaftaran/views/PendaftaranView.vue'),
        meta:      { topbar: 'Pendaftaran'},
      },
      // {
      //   path: 'igd',
      //   name: 'igd',
      //   component: () => import('@/modules/dashboard/views/ModuleComingSoonView.vue')
      // },
      // {
      //   path: 'laboratorium',
      //   name: 'laboratorium',
      //   component: () => import('@/modules/dashboard/views/ModuleComingSoonView.vue')
      // },
      // {
      //   path: 'radiologi',
      //   name: 'radiologi',
      //   component: () => import('@/modules/dashboard/views/ModuleComingSoonView.vue')
      // },
      // {
      //   path: 'apotek',
      //   name: 'apotek',
      //   component: () => import('@/modules/dashboard/views/ModuleComingSoonView.vue')
      // },
      // {
      //   path: 'rawat-inap',
      //   name: 'rawat-inap',
      //   component: () => import('@/modules/dashboard/views/ModuleComingSoonView.vue')
      // },
      // {
      //   path: 'kasir',
      //   name: 'kasir',
      //   component: () => import('@/modules/dashboard/views/ModuleComingSoonView.vue')
      // },
      // {
      //   path: 'master/users',
      //   name: 'master-users',
      //   component: () => import('@/modules/master/views/UserMasterView.vue')
      // },
      // {
      //   path: 'master/rooms',
      //   name: 'master-rooms',
      //   component: () => import('@/modules/master/views/RoomMasterView.vue')
      // },
      // {
      //   path: 'master/radiology',
      //   name: 'master-radiology',
      //   component: () => import('@/modules/master/views/RadiologyMasterView.vue')
      // },
      // {
      //   path: 'master/laboratory',
      //   name: 'master-laboratory',
      //   component: () => import('@/modules/master/views/LaboratoryMasterView.vue')
      // },
      // {
      //   path: 'master/icd',
      //   name: 'master-icd',
      //   component: () => import('@/modules/master/views/IcdMasterView.vue')
      // },
      // {
      //   path: 'master/medicines',
      //   name: 'master-medicines',
      //   component: () => import('@/modules/master/views/MedicineMasterView.vue')
      // }
    ]
  },
  // {
  //   path: '/auth',
  //   component: AuthLayout,
  //   children: [
  //     {
  //       path: 'login',
  //       name: 'login',
  //       component: () => import('@/modules/auth/views/LoginView.vue')
  //     }
  //   ]
  // }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach(async (to, from, next) => {
  NProgress.start()

  // Import store di sini untuk hindari circular dependency
  const { useAppStore }   = await import('../../stores/app.js')
  const appStore   = useAppStore()

  // Set page title
  appStore.setTopbar(to.meta.topbar)

  next()
})

router.afterEach(() => {
  NProgress.done()
})

export default router
