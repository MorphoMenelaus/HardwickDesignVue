<script setup>
import { inject, ref } from 'vue';

const props = defineProps({
	theme: String,
});

const themeChanged = inject('themeChanged');
const toggleTheme = () => {
	let themeToApply = props.theme === 'light' ? 'dark' : 'light';
	themeChanged(themeToApply); // Notify parent to toggle theme
};
</script>

<template>
	<header id="header">
		<RouterLink to="/" title="Home" class="home-icon logo">
			<picture>
				<source type="image/webp" srcset="/icons/CSHorb-0border-256.webp" />
				<source type="image/png" srcset="/icons/CSHorb-0border-256.png" />
				<img src="/icons/CSHorb-0border-256.png" class="logo" alt="Hardwick Web Design Home" />
			</picture>
		</RouterLink>
		<RouterLink to="/" title="Home">
			<h1 class="header-h1 amaranth">Hardwick Design</h1>
		</RouterLink>
		<div class="theme-bar">
			<div class="theme-bar-inner">
				<button
					type="button"
					class="theme-toggle"
					:aria-label="`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`"
					@click="toggleTheme"
					:title="`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`"
				>
					<span v-if="theme === 'light'">🌙 Dark Mode</span>
					<span v-else>☀️ Light Mode</span>
				</button>
			</div>
		</div>
	</header>
</template>

<style scoped>
header {
	color: var(--text-primary);
	background-color: var(--header-bg);
	background-image: url('/img/textureBG.webp');
	background-image: image-set(url('/img/textureBG.webp') type('image/webp'), url('/img/textureBG.jpg') type('image/jpeg'));
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	background-blend-mode: var(--header-bg-blend);
	font-size: 16px;
}

#header {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 0.5em;
	overflow: hidden;
}

h1 {
	/* color: var(--vt-c-text-light-3); */
	color: inherit;
	font-size: 3em;
	/* font-weight: bold; */
	line-height: 1.8em;
	text-transform: uppercase;
}

.home-icon {
	margin-right: 2em;
}

.linkedin {
	margin-left: 2em;
}

.logo {
	width: 4.5em;
	height: 4.5em;
	object-fit: contain;
}

.linkedin .logo {
	width: 4em;
	height: 4em;
	border: 1px #fff solid;
	border-radius: 8px;
}

a {
	text-decoration: none;
	color: inherit;
}

/* Theme Bar */
.theme-bar {
	position: absolute;
	right: 1em;
}

.theme-bar-inner {
	display: flex;
	justify-content: flex-end;
}

.theme-toggle {
	background: var(--bg-surface);
	color: var(--text-primary);
	border: 1px solid var(--border-color);
	padding: 0.35em 0.85em;
	border-radius: 2em;
	font-size: 0.85em;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.2s ease;
}

.theme-toggle:hover {
	border-color: var(--accent);
}
</style>
