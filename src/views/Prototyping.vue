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
				<h3 class="amaranth text-center">3D Modeling & Animation</h3>
				<h4>3D prototyping and animated renderings for promotional videos, advertising and prototype displays</h4>
				<p>
					What started as a love for 3D modeling and animation, has led to years working designing models and prototypes for manufacturing
					and mock-ups for marketing. Making vectors and 3D models for CNC manufacturing was not how I started this journey but I found that
					there is a demand for that and I love it.
				</p>
				<p>
					I have extensive experience creating drawings for technical manuals, instruction diagrams, and parts-breakout diagrams. Check out
					my <RouterLink to="/marketing" title="Tech Marketing Design Brochures & Documents">Tech Marketing Design page</RouterLink> for
					more examples.
				</p>
				<!-- <p>It's very satisfying to physically hold an object you just created in a computer.</p> -->
				<!-- <div v-if="!isMobile">
					<h4>My printer is capable of printing the following materials:</h4>
					<div class="flex-list">
						<ul>
							<li>ABS</li>
							<li>Polycarbonate</li>
							<li>PETG</li>
							<li>PLA</li>
						</ul>
						<ul>
							<li>HIPS (High Impact Polystyrene)</li>
							<li>PLA</li>
							<li>TPU</li>
						</ul>
					</div>
				</div> -->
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

h3,
h4 {
	margin-bottom: 0.5em;
}

h4 {
	font-size: 1.5em;
	line-height: 1.25;
	text-align: center;
}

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
	background-color: var(--pdf-viewer-bg);
	border: 1px solid rgba(0, 0, 0, 0.1);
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
	background: var(--pdf-viewer-bg);
	border: 1px rgb(0 0 0 / 45%) solid;
	border-radius: 14px;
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
