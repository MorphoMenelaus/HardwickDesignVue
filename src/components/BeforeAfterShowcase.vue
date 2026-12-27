<script setup>
import { ref } from 'vue';

const activeTab = ref('after');
const beforeTabRef = ref(null);
const afterTabRef = ref(null);

const handleTabKeydown = (event) => {
	const tabs = [
		{ key: 'before', el: beforeTabRef.value },
		{ key: 'after', el: afterTabRef.value },
	];
	const currentIndex = tabs.findIndex((t) => t.key === activeTab.value);
	let nextIndex = currentIndex;

	if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
		nextIndex = (currentIndex + 1) % tabs.length;
	} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
		nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
	} else if (event.key === 'Home') {
		nextIndex = 0;
	} else if (event.key === 'End') {
		nextIndex = tabs.length - 1;
	} else {
		return;
	}

	event.preventDefault();
	activeTab.value = tabs[nextIndex].key;
	tabs[nextIndex].el?.focus();
};

const examples = {
	before: {
		badge: 'Typical or AI Generated Site',
		headline: 'Welcome to Widget Logistics. We offer innovative supply chain solutions.',
		subtext:
			'With over 20 years of industry experience, our dedicated team provides reliable freight management and customized software for businesses nationwide.',
		critique:
			'Why it falls flat: Talks entirely about the company, relies on vague buzzwords, and forces the visitor to figure out how it actually helps them.',
	},
	after: {
		badge: 'Story-Driven Custom Site',
		headline: 'Stop Losing Margin to Delayed Shipments.',
		subtext:
			'Get real-time freight visibility and automated routing built around your warehouse workflow — so your team spends less time chasing tracking numbers and more time scaling.',
		critique:
			'Why it converts: Names the customer’s exact problem immediately, sets clear business stakes, and positions your service as the direct solution.',
	},
};
</script>

<template>
	<div class="comparison-box">
		<div class="comparison-header">
			<div>
				<h3>See the Difference in Practice</h3>
				<p>Toggle between a typical or AI generated headline and a story-driven approach:</p>
			</div>
			<div class="toggle-group" role="tablist" aria-label="Website messaging comparison" @keydown="handleTabKeydown">
				<button
					id="tab-before"
					ref="beforeTabRef"
					type="button"
					role="tab"
					:class="['toggle-btn access', { active: activeTab === 'before' }]"
					:aria-selected="activeTab === 'before'"
					aria-controls="preview-panel"
					:tabindex="activeTab === 'before' ? 0 : -1"
					@click="activeTab = 'before'"
				>
					Before (Typical)
				</button>
				<button
					id="tab-after"
					ref="afterTabRef"
					type="button"
					role="tab"
					:class="['toggle-btn access', { active: activeTab === 'after' }]"
					:aria-selected="activeTab === 'after'"
					aria-controls="preview-panel"
					:tabindex="activeTab === 'after' ? 0 : -1"
					@click="activeTab = 'after'"
				>
					After (Story-Driven)
				</button>
			</div>
		</div>

		<div id="preview-panel" class="preview-pane" role="tabpanel" :aria-labelledby="`tab-${activeTab}`" :class="activeTab" tabindex="0">
			<span class="preview-badge">{{ examples[activeTab].badge }}</span>
			<h4 class="preview-headline">{{ examples[activeTab].headline }}</h4>
			<p class="preview-subtext">{{ examples[activeTab].subtext }}</p>
			<p class="preview-critique">{{ examples[activeTab].critique }}</p>
		</div>
	</div>
</template>

<style scoped>
.comparison-box {
	background: var(--bg-subtle);
	border: 1px solid var(--border-color);
	border-radius: 0.875rem;
	padding: 2rem;
	margin-bottom: 2.5rem;
}
.comparison-header {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 1rem;
	margin-bottom: 1.5rem;
}
.comparison-header h3 {
	margin: 0 0 0.25rem;
	font-size: 1.25rem;
	color: var(--text-primary);
}
.comparison-header p {
	margin: 0;
	color: var(--text-muted);
	font-size: 0.95rem;
}
.toggle-group {
	display: inline-flex;
	background: var(--bg-tint);
	padding: 0.25rem;
	border-radius: 0.5rem;
	border: 1px solid var(--border-subtle);
}
.toggle-btn {
	border: none;
	background: transparent;
	padding: 0.5rem 1rem;
	font-size: 0.9rem;
	font-weight: 600;
	color: var(--text-muted);
	border-radius: 0.375rem;
	cursor: pointer;
	transition: all 0.15s ease;
}
.toggle-btn.active {
	background: var(--bg-surface);
	color: var(--text-primary);
	box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
}
.preview-pane {
	background: var(--bg-surface);
	border-radius: 0.625rem;
	padding: 1.75rem;
	border-left: 4px solid var(--text-muted);
	transition: border-color 0.2s ease;
}
.preview-pane.after {
	border-left-color: var(--accent);
}
.preview-badge {
	display: inline-block;
	font-size: 0.75rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	margin-bottom: 0.5rem;
	color: var(--text-muted);
}
.preview-pane.after .preview-badge {
	color: var(--accent);
}
.preview-headline {
	font-size: 1.5rem;
	font-weight: 800;
	color: var(--text-primary);
	margin: 0 0 0.75rem;
}
.preview-subtext {
	font-size: 1.05rem;
	color: var(--text-secondary);
	margin: 0 0 1.25rem;
}
.preview-critique {
	font-size: 0.9rem;
	color: var(--text-secondary);
	background: var(--bg-subtle);
	padding: 0.75rem 1rem;
	border-radius: 0.5rem;
	margin: 0;
}
</style>
