// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
//import About from '@/views/About.vue'

// 라우트 정의
const routes = [
  {
    path: '/', // URL 경로
    name: 'home', // 라우트 이름 (선택사항이지만 권장)
    component: Home, // 컴포넌트 직접 import
    meta: {
      // 메타 정보 (인증 필요 여부 등)
      requiresAuth: false,
    },
  },
  {
    path: '/about',
    name: 'about',
    // 지연 로딩 (Lazy Loading) - 해당 페이지 접속 시에만 로드
    component: () => import('@/views/About.vue'),
    meta: {
      requiresAuth: false,
    },
  },
  {
    path: '/user/:id',
    name: 'user',
    component: () => import('@/views/User.vue'),
    meta: {
      requiresAuth: false,
    },
  },
]

// 라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  // 스크롤 동작 제어
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition // 뒤로가기 시 이전 스크롤 위치
    } else {
      return { top: 0 } // 새 페이지는 맨 위로
    }
  },
})

export default router
