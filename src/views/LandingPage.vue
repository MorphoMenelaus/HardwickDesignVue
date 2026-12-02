<script setup>
import { ref, computed } from 'vue';
import HeroHeader from '@/components/HeroHeader.vue';
import StoryFramework from '@/components/StoryFramework.vue';
import ProofAndExecution from '@/components/ProofAndExecution.vue';
import Contact2 from '@/components/Contact2.vue';
import Copyright from '@/components/Copyright.vue';
</script>

<template>
	<main class="landing-page">
		<HeroHeader />
		<StoryFramework />
		<ProofAndExecution />
		<Contact2 />
		<Copyright />
	</main>
</template>
