<script setup>
import { inject } from 'vue';
import PrivacyDisclaimer from '@/components/PrivacyDisclaimer.vue';
import Copyright from '@/components/Copyright.vue';
import Contact from '@/components/Contact.vue';
import CarouselHeadlines from '@/components/CarouselHeadlines.vue';
import ProfessionalProfile from '@/components/ProfessionalProfile.vue';
// import ProfSkills from '@/components/ProfSkills.vue';
// const copyright = inject('copyright');
</script>
<template>
	<main>
		<CarouselHeadlines />
		<h1 class="page-header amaranth">About Hardwick Design</h1>
		<div class="two-panel-grid">
			<div class="two-panel-item" id="contact">
				<Contact />
			</div>
			<div class="two-panel-item">
				<div class="profile-container">
					<div class="form-header">
						<h2 class="amaranth text-center">Chris Hardwick</h2>
						<h4 class="summary text-center">Designer &mdash; Developer</h4>
						<h4 class="summary">
							More than 15 years experience delivering modern, clean production websites and graphic design assets with memorable branding.
						</h4>
					</div>
					<ProfessionalProfile :bioPic="true" :quote="true" />
				</div>
			</div>
		</div>
		<PrivacyDisclaimer />
		<Copyright />
	</main>
</template>

<style scoped>
#view {
	padding: 1em;
}

.two-panel-grid {
	width: 100%;
	display: grid;
	margin: 1em auto;
	row-gap: 1em;
}

.two-panel-item {
	padding: 1em;
	/* background-color: var(--pdf-viewer-bg); */
	border: 1px solid var(--border-color);
	border-radius: 0.8em;
	height: 100%;
	background: var(--bg-surface);
}

.profile-container {
	padding: 1.5rem;
	background: var(--bg-hero-gradient);
	border: 1px solid var(--border-color);
	border-radius: 0.875rem;
	box-shadow: 0px 0.25rem 0.25rem rgb(128 128 128 / 10%);

	@media (min-width: 1024px) {
		padding: 2.5rem;
	}
}

.panel-header {
	font-size: 2.8em;
	text-align: center;
}

.panel-header {
	font-size: 1.6em;
	font-weight: bold;
}

/* h4 {
	font-size: 1.5em;
	margin: 0.25em 1em 1em;
} */

p {
	text-indent: 1.5em;
	margin-bottom: 1em;
}

@media (max-width: 1023px) {
	.page-header {
		font-size: 2.2em;
	}
}

@media (min-width: 1024px) {
	.two-panel-grid {
		grid-template-columns: repeat(2, 1fr);
		gap: 1em;
	}
}
</style>
