<script setup>
import { inject } from 'vue';
import Copyright from '@/components/Copyright.vue';
// import CarouselBanner from '@/components/CarouselBanner.vue';
import LandingPage from '@/components/LandingPage.vue';
// import FrontPageCTA from '@/components/FrontPageCTA.vue';
import Contact from '@/components/Contact.vue';
// const copyright = inject('copyright');

const props = defineProps({
	windowWidth: Number,
});
</script>

<template>
	<main>
		<!-- <CarouselBanner :windowWidth="windowWidth" /> -->
		<!-- <div id="page-layout" class="main-home-layout">
			<h1 id="name-title" class="amaranth text-center">Hardwick Web Design</h1>
		</div> -->
		<LandingPage />
		<Contact />
		<!-- <FrontPageCTA /> -->
		<Copyright />
	</main>
</template>

<style scoped>
.main-home-layout {
	margin: 1em auto;
	padding: 1em;
}
</style>
