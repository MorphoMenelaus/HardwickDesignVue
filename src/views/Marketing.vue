<script setup>
import { ref, provide, inject, watch, onMounted, onBeforeUnmount } from 'vue';
import Copyright from '@/components/Copyright.vue';

const showHideLoader = inject('showHideLoader');
const baseUrl = inject('baseUrl');
const slideArray = inject('slideArray');
const slideIndex = inject('slideIndex');

const imageArray = ref([]);
const loading = ref('');
const error = ref(null);

const getMarketingImages = async () => {
	showHideLoader(true);
	loading.value = 'Loading...';

	let headerObj = new Headers();
	headerObj.append('Content-Type', 'application/json; charset=utf-8');
	let requestUrl = new URL('/api/seed/tech', baseUrl);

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
	getMarketingImages();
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
			<h2 class="page-header amaranth">Turn Complex Product Specs Into Clear Sales Tools</h2>
			<h4 class="summary">
				Technical buyers don’t buy what they can’t quickly understand. we design precision&dash;engineered catalogs, spec sheets, and advertising
				assets that translate dense product data into clear, persuasive visuals &mdash; helping your engineers and sales teams close deals faster
				without sacrificing technical accuracy.
			</h4>
			<h4 class="summary">
				Browse the gallery below or view the <RouterLink to="/pdfs" title="Online and Print Catalog PDFs">PDF gallery</RouterLink> to see
				how complex specifications become easy-to-navigate sales tools.
			</h4>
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
#page-layout a {
	color: inherit;
}

#page-layout a:hover {
	color: #b3dbff;
}

p {
	text-indent: 1.5em;
	margin-bottom: 0.5em;
}

#techMarketing {
	margin-top: 2em;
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

.cards {
	display: grid;
	width: 100%;
	gap: 1rem;
	grid-template-columns: repeat(2, 1fr);
	grid-auto-rows: 55vw;
	/* grid-template-rows: 400px repeat(auto-fill, 400px) 400px; */
}

.card {
	background-color: #e5f0fb;
	box-sizing: border-box;
	border: 1px solid var(--border-color);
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

@media (max-width: 1023px) {
	.page-header {
		font-size: 2.2em;
	}
}

@media (min-width: 768px) {
	.cards {
		grid-template-columns: repeat(3, 1fr);
		grid-auto-rows: 45vw;
	}
}

@media (min-width: 992px) {
	.cards {
		grid-template-columns: repeat(4, 1fr);
		grid-auto-rows: 35vw;
	}
}

@media (min-width: 1200px) {
	.cards {
		grid-template-columns: repeat(5, 1fr);
		grid-auto-rows: 25vw;
	}
}
</style>
