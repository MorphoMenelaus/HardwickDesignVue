<script setup>
import { onBeforeMount, onMounted, ref, provide, inject } from 'vue';
import { RouterLink, RouterView } from 'vue-router';
import SlideViewer from '@/components/SlideViewer.vue';
import MainHeader from '@/components/MainHeader.vue';
import MainNavbar from '@/components/MainNavbar.vue';
import MainFooter from '@/components/MainFooter.vue';

const theme = ref('light');
const showHideLoader = ref(false);
const isMobile = ref(window.innerWidth < 1024);
const windowWidth = ref(window.innerWidth);
const slideArray = ref([]);
const slideIndex = ref(null);
const isMobileLandscape = ref(
	screen.orientation.type.includes('landscape') && window.innerHeight < 600 && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent),
);

const setThemePreference = (str) => {
	let newTheme = str;
	localStorage.setItem('theme', newTheme);
	theme.value = newTheme;
	document.documentElement.setAttribute('data-theme', newTheme);
};

const getThemePreference = () => {
	let savedTheme = localStorage.getItem('theme');
	const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
	// If the user has never saved an override, set default to prefers-color-scheme
	const themeToApply = savedTheme || (systemPrefersDark ? 'dark' : 'light');
	theme.value = themeToApply;
	document.documentElement.setAttribute('data-theme', themeToApply);
};

const checkOrientation = () => {
	isMobileLandscape.value =
		screen.orientation.type.includes('landscape') && window.innerHeight < 600 && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
};

provide('showHideLoader', (bool) => (showHideLoader.value = bool));
provide('slideArray', (slides) => (slideArray.value = slides));
provide('slideIndex', (index) => (slideIndex.value = index));
provide('themeChanged', (str) => setThemePreference(str));
window.addEventListener('resize', () => {
	isMobile.value = window.innerWidth < 1024;
	windowWidth.value = window.innerWidth;
	checkOrientation();
});

onBeforeMount(() => {
	getThemePreference();
});
</script>

<template>
	<div v-if="isMobileLandscape" class="rotate-warning">
		<h2>For best user experience,<br />landscape view is not supported on mobile devices.</h2>
		<p>Please rotate your mobile device to portrait view.</p>
	</div>
	<div id="loading-icon" :class="showHideLoader ? 'loading' : ''">
		<div class="spinner-comet"></div>
	</div>
	<Transition name="fade">
		<SlideViewer
			v-if="slideArray.length > 0 && slideIndex !== null"
			:slideArray="slideArray"
			:slideIndex="slideIndex"
			:isMobile="isMobile"
		/>
	</Transition>

	<MainHeader v-if="!isMobile" :theme="theme" />

	<MainNavbar :isMobile="isMobile" :isMobileLandscape="isMobileLandscape" />

	<RouterView
		id="main-content"
		tabindex="-1"
		:windowWidth="windowWidth"
		:isMobile="isMobile"
		:class="isMobile ? 'mobile' : ''"
		:theme="theme"
	/>

	<MainFooter :isMobile="isMobile" />
</template>

<style scoped>
.rotate-warning {
	position: fixed;
	inset: 0;
	background-color: #1a1a1a;
	color: #fff;
	z-index: 999999;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	text-align: center;
	padding: 15px;
	background-position-y: top;
	font-size: 12px;
}

#loading-icon {
	display: none;
	align-content: center;
	justify-content: center;
	position: fixed;
	inset: 0;
	width: 100vw;
	background-color: rgb(0 0 0 / 25%);
	backdrop-filter: blur(5px);
	transition: background-color 0.3 ease-in-out;
	z-index: 15000;
}

.loader-icon {
	height: 48px;
	width: 48px;
	border: 3px solid;
	border-radius: 100%;
	border-color: red white blue black;
	animation: loader 0.5s linear infinite;
}

#loading-icon.loading {
	display: grid;
}
</style>
