import type { RouteConfig } from '@/helpers/route.helper'

/**
 * EstateX Route Configuration
 * 
 * Centralized route definitions for the application.
 * Add new routes here with lazy-loaded components.
 */
export const routeConfig: RouteConfig[] = [
    {
        path: '/',
        component: () => import('@/views/Home'),
    },
    {
        path: '/about',
        component: () => import('@/views/About'),
    },
    {
        path: '/properties',
        component: () => import('@/views/Properties'),
    },
    {
        path: '*',
        component: () => import('@/views/NotFound'),
    },
]
