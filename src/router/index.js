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
			meta: {
				requiresAuth: false,
				title: null,
				description:
					'Custom web design, web application development, and visual marketing assets engineered to convert visitors into leads.',
			},
		},
		{
			path: '/websites',
			name: 'Websites',
			component: () => import('../views/Websites.vue'),
			meta: {
				requiresAuth: false,
				title: 'Custom Websites & Vue Web Apps',
				description: 'Design and development of custom websites and Vue.js web applications.',
			},
		},
		{
			path: '/marketing',
			name: 'Marketing',
			component: () => import('../views/Marketing.vue'),
			meta: {
				requiresAuth: false,
				title: 'Brand Identity & Marketing Asset Design',
				description: 'Design of brand identity and marketing assets including logos, brochures, catalogs, and more.',
			},
		},
		{
			path: '/prototyping',
			name: 'Prototyping',
			component: () => import('../views/Prototyping.vue'),
			meta: {
				requiresAuth: false,
				title: '3D Product Design & UI Prototyping',
				description: '3D product design and user interface prototyping services.',
			},
		},
		{
			path: '/pdfs',
			name: 'PdfView',
			component: () => import('../views/PdfView.vue'),
			meta: {
				requiresAuth: false,
				title: 'Interactive Catalogs, Brochures & PDF Design',
				description: 'Interactive catalogs, brochures, and PDF design services.',
			},
		},
		{
			path: '/about',
			name: 'about',
			component: () => import('../views/AboutView.vue'),
			meta: {
				requiresAuth: false,
				title: 'About Chris Hardwick',
				description: 'Learn more about Chris Hardwick, the founder of Hardwick Design.',
			},
		},
		{
			path: '/:pathMatch(.*)*',
			name: 'NotFound',
			component: () => import('@/views/NotFound.vue'),
			metaRobots: { noindex: true, nofollow: true },
			meta: { requiresAuth: false, title: '404 - Not Found', description: 'The page you are looking for does not exist.' },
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

	if (to.meta?.metaRobots) {
		const robotsMetaTag = document.querySelector('meta[name="robots"]');
		if (robotsMetaTag) {
			robotsMetaTag.setAttribute(
				'content',
				`${to.meta.metaRobots.noindex ? 'noindex' : 'index'}, ${to.meta.metaRobots.nofollow ? 'nofollow' : 'follow'}`,
			);
		}
	}

	document.title = to?.meta?.title ? `${to.meta.title} | Hardwick Design` : 'Hardwick Design | Custom Web Design & Web App Development';

	const description = document.querySelector('meta[name="description"]');
	if (description) {
		description.setAttribute(
			'content',
			to?.meta?.description ||
				'Custom web design, web application development, and visual marketing assets engineered to convert visitors into leads.',
		);
	}

	const ogDescription = document.querySelector('meta[property="og:description"]');
	if (ogDescription) {
		ogDescription.setAttribute(
			'content',
			to?.meta?.description ||
				'Custom web design, web application development, and visual marketing assets engineered to convert visitors into leads.',
		);
	}

	const canonical = document.querySelector('link[rel="canonical"]');
	if (canonical) {
		const cleanPath = to.path === '/' ? '/' : to.path.replace(/\/$/, '');
		canonical.setAttribute('href', `https://hardwick.design${cleanPath}`);
	}
});

router.beforeEach((to) => {
	sendAnalyticsEvent('router_navigate', `to_${to.href}`);
});

export default router;
