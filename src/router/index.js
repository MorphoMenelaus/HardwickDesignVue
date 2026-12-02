import { createRouter, createWebHistory } from 'vue-router';
import { sendAnalyticsEvent } from '@/dependencies/csh-libs.js';
import LandingPage from '../views/LandingPage.vue';

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{
			path: '/',
			name: 'home',
			component: LandingPage,
			meta: { requiresAuth: false, title: 'Hardwick Design | Home' },
		},
		{
			path: '/websites',
			name: 'Websites',
			component: () => import('../views/Websites.vue'),
			meta: { requiresAuth: false, title: 'Websites | Hardwick Design' },
		},
		{
			path: '/marketing',
			name: 'Marketing',
			component: () => import('../views/Marketing.vue'),
			meta: { requiresAuth: false, title: 'Marketing | Hardwick Design' },
		},
		{
			path: '/prototyping',
			name: 'Prototyping',
			component: () => import('../views/Prototyping.vue'),
			meta: { requiresAuth: false, title: 'Prototyping | Hardwick Design' },
		},
		{
			path: '/pdfs',
			name: 'PdfView',
			component: () => import('../views/PdfView.vue'),
			meta: { requiresAuth: false, title: 'PDFs | Hardwick Design' },
		},
		{
			path: '/about',
			name: 'about',
			// route level code-splitting
			// this generates a separate chunk (About.[hash].js) for this route
			// which is lazy-loaded when the route is visited.
			component: () => import('../views/AboutView.vue'),
			meta: { requiresAuth: false, title: 'About | Hardwick Design' },
		},
		{
			path: '/:pathMatch(.*)*',
			name: 'NotFound',
			component: () => import('@/views/NotFound.vue'),
			meta: { title: '404 - Not Found | Hardwick Design' },
		},
	],
	scrollBehavior(to, from, savedPosition) {
		if (to.hash) {
			return new Promise((resolve) => {
				setTimeout(() => {
					resolve({
						el: to.hash,
						behavior: 'smooth',
					});
				}, 200);
			});
		}
		// If the browser back/forward button is pressed, maintain the saved position
		if (savedPosition) {
			return savedPosition;
		}
		// Otherwise, always scroll to the top of the page
		return { top: 0 };
	},
});

router.beforeEach((to, from) => {
	// Force Canonical Route
	// Strips trailing slash and triggers a clean redirect loop before permission parsing
	if (to.path !== '/' && to.path.endsWith('/')) {
		return {
			path: to.path.slice(0, -1),
			query: to.query,
			hash: to.hash,
		};
	}
});

router.beforeEach((to) => {
	sendAnalyticsEvent('router_navigate', `to_${to.href}`);
});

export default router;
