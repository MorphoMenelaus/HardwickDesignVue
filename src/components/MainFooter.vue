<script setup>
import { inject } from 'vue';
import ProfessionalProfile from '@/components/ProfessionalProfile.vue';
const appCurrentVersion = inject('appCurrentVersion');
defineProps({
	isMobile: Boolean,
});
</script>

<template>
	<footer id="footer">
		<div id="profile">
			<ProfessionalProfile :profileLink="true" :linkedinLink="true" :header="true" />
		</div>
	</footer>
	<div id="psuedo-footer">
		<RouterLink to="/about#contact" title="Contact Hardwick Web Design">
			<h3 class="amaranth"><span v-if="!isMobile">Contact </span>Hardwick Design</h3>
		</RouterLink>
	</div>
</template>

<style scoped>
#profile {
	width: 100%;
	margin-bottom: 2.75em;
	padding: 2em 10% 1em;
	/* color: var(--text-primary); */
	/* background-color: rgb(148 189 209 / 60%); */
	background-image: var(--profile-bg);
}

footer {
	/* background-color: #79c6ec; */
	color: var(--text-primary);
	background-color: var(--header-bg);
	background-image: url('/img/textureBG.webp');
	background-image: image-set(url('/img/textureBG.webp') type('image/webp'), url('/img/textureBG.jpg') type('image/jpeg'));
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	background-blend-mode: var(--header-bg-blend);
	position: sticky;
	bottom: 0px;
	z-index: 0;
}

#psuedo-footer {
	position: fixed;
	bottom: 0;
	right: 0;
	left: 0;
	height: 3em;
	padding: 1em;
	overflow: hidden;
	background-color: rgb(114, 168, 190);
	background-image: var(--nav-bg);
	border-top: 1px rgb(2 6 24) solid;
	display: flex;
	justify-content: center;
	align-items: center;
	position: fixed;
	z-index: 9999999;
}

#psuedo-footer a {
	color: var(--text-secondary);
	text-decoration: none;
}

#psuedo-footer a:hover {
	color: #185abc;
}

@media (max-width: 767px) {
	div#profile {
		display: none;
	}
}
</style>
