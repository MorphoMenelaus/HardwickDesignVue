<script setup>
const props = defineProps({
	notifyObject: Object,
});
</script>

<template>
	<Transition name="fade">
		<div id="notification" v-if="notifyObject.message">
			<div id="notify-box" class="text-center">
				<h2 :class="[props.notifyObject.success ? 'success' : props.notifyObject.warning ? 'warning' : 'error']">
					{{ notifyObject.message }}
				</h2>
				<button
					class="btn"
					@click="
						notifyObject.message = '';
						notifyObject.success = false;
						notifyObject.warning = false;
					"
					title="Close notification"
				>
					Close
				</button>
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
	color: #00ff00;
}
.error {
	color: #ff0000;
}
.warning {
	color: #ffff00;
}

@media (min-width: 1024px) {
	h2 {
		font-size: 2rem;
		/* line-height: 3 */
	}
}
</style>
