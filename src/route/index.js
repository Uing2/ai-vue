import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'

const backendRoutes = [
    {
        path: '/back',
        redirect: '/back/dashboard',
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
                    title: '情绪日志',
                    icon: 'User'
                }
            }
        ]
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes: [
        ...backendRoutes,
        {
            path: '/auth',
            component: AuthLayout,
            children: [
                {
                    path: "login",
                    component: () => import('@/views/login.vue'),
                    meta: {
                        title: '登录'
                    }
                },
                {
                    path: "register",
                    component: () => import('@/views/register.vue'),
                    meta: {
                        title: '注册'
                    }
                },
            ]
        }
    ]
})

// 路由前置守卫
router.beforeEach((to, form, next) => {
    const token = localStorage.getItem('token')
    // 当前用户是否登录
    if (token) {
        // 如果是后台用户，跳转到后台首页
        const userInfo = JSON.parse(localStorage.getItem('userInfo'))
        if (userInfo.userType === 2) {
            if (to.path.startsWith('/back')) {
                next()
            } else {
                next({ path: '/back/dashboard' })
            }
        } else if (userInfo.userType === 1) {
            // 如果是普通用户，跳转到普通用户首页

        }
    } else {
        // 未登录，跳转到登录页
        if (to.path.startsWith('/back')) {
            // 访问后台页面，跳转到登录页
            next({ path: '/auth/login' })
        } else {
            next()
        }
    }
})

export default router