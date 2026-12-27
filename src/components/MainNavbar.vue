<script setup>
import { ref, inject, onMounted, onUnmounted } from 'vue';
import { useWindowEvent } from '@/composables/useCommonEvents.js';

defineProps({
	isMobile: Boolean,
	isMobileLandscape: Boolean,
});

const showHideLoader = inject('showHideLoader');

const hamburger = ref(null);
const mobileNav = ref(null);
const isScrolled = ref(false);
const mobileMenuShow = ref(false);
const startY = ref(null);

const handleScroll = () => {
	isScrolled.value = window.scrollY > 20;
};

const showHideNav = () => {
	mobileMenuShow.value = !mobileMenuShow.value;
};

const closeMobileMenu = () => {
	mobileMenuShow.value = false;
};

const handleDocumentPointerDown = (event) => {
	const target = event.target;
	if (!(target instanceof Node)) return;
	if (hamburger.value?.contains(target) || mobileNav.value?.contains(target)) return;

	closeMobileMenu();
};

const handleTouchStart = (event) => {
	startY.value = event.touches[0].clientY;
};

const handleTouchEnd = (event) => {
	const endY = event.changedTouches[0].clientY;
	const diff = startY.value - endY;

	if (diff > 50) {
		mobileMenuShow.value = false;
	}
};

useWindowEvent('keydown', (event) => {
	if (event.key === 'Escape' && mobileMenuShow.value) {
		closeMobileMenu();
		hamburger.value?.focus();
	}
});

onMounted(() => {
	document.addEventListener('pointerdown', handleDocumentPointerDown);
	window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
	document.removeEventListener('pointerdown', handleDocumentPointerDown);
	window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
	<a href="#main-content" class="skip-link access">Skip to main content</a>
	<div id="mobile-container">
		<div v-if="isMobile" class="mobile-menu-icon">
			<button
				id="hamburger"
				ref="hamburger"
				type="button"
				class="access"
				:aria-expanded="mobileMenuShow"
				aria-controls="primary-navigation"
				aria-label="Toggle navigation menu"
				@click="showHideNav()"
			>
				<span aria-hidden="true"></span>
				<span aria-hidden="true"></span>
				<span aria-hidden="true"></span>
			</button>
			<div class="home-title">
				<span class="site-brand amaranth uppercase">
					<RouterLink to="/" class="access">Hardwick Design</RouterLink>
				</span>
			</div>
		</div>
	</div>
	<Transition name="slide-down">
		<nav
			v-if="!isMobile || mobileMenuShow"
			id="primary-navigation"
			ref="mobileNav"
			aria-label="Primary"
			class="russo-one"
			:class="['navbar', { 'is-scrolled': isScrolled }, { mobile: isMobile }]"
			@touchstart="handleTouchStart"
			@touchend="handleTouchEnd"
		>
			<div class="nav-container">
				<div class="menu" @click="closeMobileMenu">
					<RouterLink to="/" class="access">Overview</RouterLink>
					<RouterLink to="/websites" class="access">Web Development</RouterLink>
					<RouterLink to="/marketing" class="access">Marketing Assets</RouterLink>
					<RouterLink to="/prototyping" class="access">3D&nbsp;Design / Prototyping</RouterLink>
					<RouterLink to="/pdfs" class="access">Catalog&nbsp;PDFs</RouterLink>
					<RouterLink to="/about" class="access">Contact / About</RouterLink>
				</div>
			</div>
		</nav>
	</Transition>
</template>

<style scoped>
.navbar {
	position: sticky;
	top: 0;
	z-index: 1000;
	transition: all 0.3s ease;
	border-bottom: 1px solid #eee;
	color: var(--vt-c-text-light-3);
	background-color: rgb(114, 168, 190);
	background-image: var(--nav-bg);
	box-shadow: rgba(0, 0, 0, 0.8) 0px 1px 5px;
}

.nav-container {
	margin: 0 auto;
	display: flex;
	justify-content: center;
	align-items: center;
}

.logo {
	font-weight: bold;
	font-size: 1.5rem;
}

.menu {
	display: flex;
	align-items: center;
	color: var(--text-secondary);
	text-transform: uppercase;
	user-select: none;
}

.menu a {
	text-decoration: none;
	padding: 0.6em 2em;
	color: var(--text-secondary);
	border-left: 1px solid rgb(51, 51, 51);
	border-right: 1px solid rgb(51, 51, 51);
	background-color: rgb(118, 171, 191);
	background-image: var(--nav-bg);
	transition: background-color 0.3s;
	cursor: pointer;
}

.menu a:hover {
	background-color: rgb(19, 59, 119);
}

.menu a:hover {
	color: rgb(205, 228, 113);
}

.menu a:focus-visible {
	outline: 3px solid rgb(205, 228, 113);
	outline-offset: -3px;
}

a.router-link-active {
	background-image: unset;
	background-color: rgb(24, 90, 188);
	box-shadow:
		rgba(0, 0, 0, 0.25) 4px 4px 4px 1px inset,
		rgba(0, 0, 0, 0.25) -2px -2px 4px 0px inset;
	color: white !important;
}

#mobile-container {
	position: fixed;
	top: 0;
	right: 0;
	left: 0;
	z-index: 2;
}

.home-title {
	width: calc(100vw - 6.5em);
	display: flex;
	align-self: center;
	justify-content: center;
	user-select: none;
}

.home-title a {
	color: var(--text-secondary) !important;
	text-decoration: none;
	background-color: unset;
	box-shadow: unset;
}

.mobile-menu-icon {
	display: flex;
	flex-flow: row nowrap;
	position: absolute;
	top: 0;
	right: 0;
	left: 0;
	width: 100%;
	height: 4.2em;
	background-color: rgb(114, 168, 190);
	background: var(--nav-bg);
	box-shadow: 0px 1px 6px rgb(0 0 0 / 75%);
	z-index: 2;
	overflow: hidden;
}

#hamburger {
	display: flex;
	flex-direction: column;
	justify-content: center;
	width: 3.2em;
	height: 3.2em;
	margin: 0.5em 0.65em;
	padding: 0.3em;
	border: 1px solid rgb(170 170 170 / 50%);
	border-radius: 100%;
	background-color: rgb(37, 89, 150);
	cursor: pointer;
}

#hamburger span {
	display: block;
	margin: 4px;
	border-top: 2px solid #fff;
}

.mobile.navbar {
	position: fixed;
	top: 4.25em;
}

.mobile .menu {
	position: relative;
	display: flex;
	flex-direction: column;
	width: 100vw;
	color: #333;
	overflow: hidden;
}

.mobile .menu a {
	color: var(--text-secondary);
	margin-right: 0;
	user-select: none;
	width: 100%;
	padding-left: 2em;
}

.mobile .home-title {
	display: flex;
	justify-content: center;
	align-items: center;
	width: calc(100vw - 3em);
	height: auto;
	padding-right: 3em;
}

.mobile .home-title a {
	border: none;
}

.skip-link {
	position: fixed;
	top: -100px;
	left: 1rem;
	z-index: 2000;
	background: var(--bg-surface);
	color: var(--text-primary);
	padding: 0.65rem 1.1rem;
	border-radius: 0.5rem;
	border: 2px solid var(--accent);
	font-weight: 700;
	text-decoration: none;
}

.skip-link:focus-visible {
	top: 0.75rem;
}

.site-brand {
	font-size: 1.17rem;
	font-weight: 700;
}
</style>
