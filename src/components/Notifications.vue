<script setup>
import { ref, watch, nextTick } from 'vue';
import { useWindowEvent } from '@/composables/useCommonEvents.js';

const props = defineProps({
	notifyObject: {
		type: Object,
		required: true,
	},
});

const emit = defineEmits(['close']);
const closeBtnRef = ref(null);
let previouslyFocused = null;

const closeNotification = () => {
	props.notifyObject.message = '';
	props.notifyObject.success = false;
	props.notifyObject.warning = false;
	emit('close');
};

watch(
	() => props.notifyObject.message,
	async (newMsg) => {
		if (newMsg) {
			previouslyFocused = document.activeElement;
			await nextTick();
			closeBtnRef.value?.focus();
		} else if (previouslyFocused instanceof HTMLElement) {
			previouslyFocused.focus();
			previouslyFocused = null;
		}
	},
);

useWindowEvent('keydown', (e) => {
	if (e.key === 'Escape' && props.notifyObject.message) {
		closeNotification();
	}
});
</script>

<template>
	<Transition name="fade">
		<div v-if="notifyObject.message" id="notification" @click.self="closeNotification">
			<div id="notify-box" class="text-center" role="alertdialog" aria-modal="true" aria-labelledby="notify-heading">
				<h2 id="notify-heading" :class="[props.notifyObject.success ? 'success' : props.notifyObject.warning ? 'warning' : 'error']">
					{{ notifyObject.message }}
				</h2>
				<button ref="closeBtnRef" type="button" class="btn" @click="closeNotification">Close</button>
			</div>
		</div>
	</Transition>
</template>

<style scoped>
#notification {
	position: absolute;
	inset: 0;
	background-color: rgb(0 0 0 / 60%);
	backdrop-filter: blur(2px);
	display: grid;
	align-items: center;
	justify-content: center;
	z-index: 500;
	border-radius: 0.5rem;
	padding: 1.5rem;
}

#notify-box {
	padding: 1rem 2rem;
	margin: 4rem auto;
	width: fit-content;
	height: fit-content;
	background-color: #000;
	border: 1px #ddd solid;
	border-radius: 5px;
}

h2 {
	font-size: 1.25rem;
	margin-bottom: 2rem;
}

.mobile #notify-box {
	width: 90%;
}

.success {
	color: #4ade80;
}
.error {
	color: #f87171;
}
.warning {
	color: #facc15;
}

@media (min-width: 1024px) {
	h2 {
		font-size: 2rem;
	}
}
</style>
