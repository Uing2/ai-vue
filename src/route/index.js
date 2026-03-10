import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
const backendRouter = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/back',
            component: BackendLayout,
            children: [
                {
                    path: "dashboard",
                    component: () => import('@/views/dashboard.vue'),
                    meta: {
                        title: '数据分析',
                        icon: 'PieChart',
                    }
                },
                {
                    path: "knowledge",
                    component: () => import('@/views/knowledge.vue'),
                    meta: {
                        title: '知识文章',
                        icon: 'Document'
                    }
                },
                {
                    path: "consultations",
                    component: () => import('@/views/consultations.vue'),
                    meta: {
                        title: '咨询记录',
                        icon: 'Message'
                    }
                },
                {
                    path: "emotional",
                    component: () => import('@/views/emotional.vue'),
                    meta: {
                        title: '情感日志',
                        icon: 'User'
                    }
                }
            ]
        }
    ]
})

export default backendRouter
