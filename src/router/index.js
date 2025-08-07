import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TarievenView from '@/views/TarievenView.vue'
import CookiesBeleid from '@/views/CookiesBeleid.vue'
import NotFound from '@/views/NotFound.vue'
import ContactComponent from "@/components/ContactComponent.vue";

const routes = [
  {
    path: '/', 
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Home - Seber NV',
      analytics: true // Markeer routes die getrackt moeten worden
    }
  },
  {
    path: '/tarieven',  
    name: 'tarieven',
    component: TarievenView,
    meta: {
      title: 'Tarieven - Seber NV',
      analytics: true
    }
  },
  {
    path: '/cookiesbeleid',  // Aangepaste spelling voor consistentie
    name: 'cookiesbeleid',
    component: CookiesBeleid,
    meta: {
      title: 'Cookiebeleid - Seber NV',
      analytics: true
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: 'Pagina niet gevonden - Seber NV',
      analytics: false // 404-pagina's niet tracken
    }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: ContactComponent,
    meta: {
      title: 'Contactformulier - Seber NV',
      analytics: true
    },
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  }
})

// Google Analytics page tracking
router.afterEach((to) => {
  // Update document title
  document.title = to.meta.title || 'Seber NV'

  // Track pageview als cookies geaccepteerd zijn en route is gemarkeerd voor tracking
  if (to.meta.analytics !== false && 
      localStorage.getItem('cookieConsent') === 'accepted' && 
      typeof window.gtag !== 'undefined') {
    
    window.gtag('event', 'page_view', {
      page_title: to.meta.title,
      page_path: to.path,
      page_location: window.location.origin + to.fullPath
    })
  }
})

export default router