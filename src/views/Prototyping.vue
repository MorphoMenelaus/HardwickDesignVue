<script setup>
import { ref, provide, inject, watch, onMounted, onBeforeUnmount } from 'vue';
import CarouselProto from '@/components/CarouselProto.vue';
import Copyright from '@/components/Copyright.vue';

defineProps({
	isMobile: Boolean,
});

const showHideLoader = inject('showHideLoader');
const baseUrl = inject('baseUrl');
const slideArray = inject('slideArray');
const slideIndex = inject('slideIndex');

const imageArray = ref([]);
const loading = ref('');
const error = ref(null);

const getPrototypeImages = async () => {
	showHideLoader(true);
	loading.value = 'Loading...';

	let headerObj = new Headers();
	headerObj.append('Content-Type', 'application/json; charset=utf-8');
	let requestUrl = new URL('/api/seed/proto', baseUrl);

	let request = new Request(requestUrl.toString(), {
		method: 'GET',
		headers: headerObj,
	});

	try {
		let response = await fetch(request);

		if (response?.ok) {
			let data = await response.json();
			imageArray.value = data.data;
			slideArray(data.data);
		}
	} catch (err) {
		console.error(err);
		error.value = err;
	} finally {
		loading.value = !imageArray.value.length > 0 ? 'No results' : '';
		showHideLoader(false);
	}
};

onMounted(() => {
	getPrototypeImages();
});

onBeforeUnmount(() => {
	imageArray.value = [];
	slideArray(imageArray);
	slideIndex(null);
	showHideLoader(false);
});
</script>
<template>
	<main>
		<div id="page-layout">
			<h2 class="page-header amaranth">3D Renderings, Animation &amp; Prototyping</h2>
		</div>
		<div id="headline-container">
			<CarouselProto />
			<div id="description-container">
				<h2 class="amaranth text-center top-header">
					<strong>3D Design:</strong> Animated renderings for promotional videos, advertising and prototyping
				</h2>
				<h4 class="summary">
					What started as a love for 3D modeling and animation, has led to years of creating &mdash; designing models, prototypes, and
					renderings for manufacturing and marketing. Laying out vector drawings and designing 3D models for promotional media and CNC
					manufacturing was not how I started this journey but I realized there is a demand for this technology I am passionate about.
				</h4>
				<h4 class="summary">
					I have extensive experience creating drawings for technical manuals, instruction diagrams, and parts-breakout diagrams. Check out
					my <RouterLink to="/marketing" title="Tech Marketing Design Brochures & Documents">Tech Marketing Design page</RouterLink> for
					more examples.
				</h4>
			</div>
		</div>
		<div class="slideContainer" id="techMarketing">
			<div v-if="imageArray.length > 0" class="cards">
				<picture v-for="(item, index) in imageArray" :key="index" class="card" @click="slideIndex(index)">
					<source :srcset="`${item.url}.webp`" type="image/webp" />
					<source :srcset="`${item.url}.jpg`" type="image/jpeg" />
					<img :src="`${item.url}.jpg`" :alt="item.alt" :title="item.title" :data-fullsize="`${item.fullSize}.jpg`" />
				</picture>
			</div>
			<div v-else class="text-center">
				<h1>{{ loading }}</h1>
				<h3 v-if="error" :class="error ? 'error' : ''">{{ error }}</h3>
			</div>
		</div>
		<Copyright />
	</main>
</template>

<style scoped>
#description-container a {
	color: inherit;
}

#description-container a:hover {
	color: #b3dbff;
}

/* h3,
h4 {
	margin-bottom: 0.5em;
} */

p {
	text-indent: 1.5em;
	margin-bottom: 0.5em;
}

#techMarketing {
	margin-top: 2em;
}

#headline-container {
	display: grid;
	grid-template-columns: 1fr;
	gap: 1em;
	width: 95%;
	margin: auto;
	padding: 1em;
	/* background-color: var(--pdf-viewer-bg); */
	background: var(--bg-hero-gradient);
	border: 1px solid var(--border-color);
	border-radius: 0.8em;
}

#description-container {
	padding-left: 1em;
	padding-right: 1em;
}

.slideContainer {
	width: 95%;
	margin: 1em auto 2em;
	padding: 1em;
	/* background: var(--pdf-viewer-bg); */
	border: 1px var(--border-color) solid;
	border-radius: 14px;
	background: var(--bg-surface);
}

.top-header {
	font-size: 1.8em;
	width: 90%;
	margin: 1rem auto;
}

.cards {
	display: grid;
	width: 100%;
	gap: 1rem;
	grid-template-columns: repeat(2, 1fr);
	grid-auto-rows: 55vw;
}

.card {
	background-color: #e5f0fb;
	box-sizing: border-box;
	border: 1px solid rgba(0, 0, 0, 0.1);
	border-radius: 0.8em;
	min-height: 180px;
	padding: 0.5em;
	padding: 15px;
	cursor: pointer;
	box-shadow: 0 0 0 0 rgba(24, 90, 188, 0);
	transition:
		transform 0.3s,
		box-shadow 0.2s;
}

.card:hover {
	box-shadow: 0 0 10px 2px #185abc;
	transform: scale(1.05, 1.05);
}

.card img {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.flex-list {
	display: flex;
	flex-flow: row wrap;
	justify-content: center;
}

@media (max-width: 1023px) {
	.page-header {
		font-size: 2.2em;
	}
}

@media (min-width: 768px) {
	.cards {
		grid-template-columns: repeat(3, 1fr);
	}
}

@media (min-width: 992px) {
	.cards {
		grid-template-columns: repeat(4, 1fr);
	}
}

@media (min-width: 1024px) {
	#headline-container {
		grid-template-columns: repeat(2, 1fr);
	}

	.top-header {
		font-size: 2.2em;
	}

	.cards {
		grid-auto-rows: 25vw;
	}
}

@media (min-width: 1200px) {
	.cards {
		grid-template-columns: repeat(5, 1fr);
	}
}
</style>
