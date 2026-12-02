<script setup>
import BeforeAfterShowcase from '@/components/BeforeAfterShowcase.vue';
</script>

<template>
	<section id="story-framework" class="story-section">
		<div id="bg-parent">
			<div class="one"></div>
			<div class="two"></div>
		</div>
		<div class="section-container">
			<div class="section-header">
				<h2>A Website Needs to Tell a Story</h2>
				<p class="lead">
					Any AI builder or WordPress template can assemble a webpage. Only a clear, customer-focused story earns trust and turns visitors
					into leads.
				</p>
			</div>

			<div class="two-col-grid">
				<div class="card">
					<h3>Let me help you tell your story.</h3>
					<p class="controlling-idea"><strong>The Goal:</strong> Uncovering real solutions for your audience.</p>
					<ul class="framework-list">
						<li>
							<strong>The Hero (Your Customer):</strong> We shift the spotlight off your company bio and onto the people you serve—and the
							specific segments you want to reach.
						</li>
						<li>
							<strong>The Stakes (Their Problem):</strong> We clarify the surface-level roadblocks they face, the frustration it causes, and
							why solving it matters.
						</li>
						<li>
							<strong>The Obstacle:</strong> We identify the bad alternatives or industry confusion standing in their way—and position your
							business as the clear guide out.
						</li>
					</ul>
				</div>

				<div class="card">
					<h3>Three questions before we write a single line of code.</h3>
					<ol class="process-list">
						<li>
							<strong>Who is this for?</strong>
							<span>Defining your ideal customer, their goals, and what earns their trust.</span>
						</li>
						<li>
							<strong>What is the message?</strong>
							<span>Crafting a clear value proposition visitors understand in five seconds.</span>
						</li>
						<li>
							<strong>How should it look?</strong>
							<span>Designing a custom interface that reinforces your message and guides action.</span>
						</li>
					</ol>
				</div>
			</div>

			<BeforeAfterShowcase />

			<div class="engineering-bridge">
				<p>
					Once your story is clear, I engineer the custom design, speed, and technical architecture required to deliver it—no bloated
					templates getting in the way.
				</p>
			</div>
		</div>
	</section>
</template>

<style scoped>
.story-section {
	padding: 5rem 0;
	position: relative;
}

.section-header {
	max-width: 46rem;
	margin-bottom: 3rem;
}

.section-header h2 {
	font-size: clamp(1.875rem, 3vw, 2.5rem);
	font-weight: 800;
	color: var(--text-primary);
	margin: 0 0 0.75rem;
}

.lead {
	font-size: 1.125rem;
	color: var(--text-secondary);
	margin: 0;
}

.two-col-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
	gap: 2rem;
	margin-bottom: 2.5rem;
}

.card {
	background: var(--bg-surface);
	border: 1px solid var(--border-subtle);
	border-radius: 0.75rem;
	padding: 2rem;
	box-shadow: var(--shadow-card);
}

.card h3 {
	font-size: 1.35rem;
	font-weight: 700;
	color: var(--text-primary);
	margin: 0 0 1rem;
}

.controlling-idea {
	background: var(--accent-soft);
	color: var(--accent-soft-text);
	padding: 0.75rem 1rem;
	border-radius: 0.5rem;
	margin: 0 0 1.25rem;
}

.framework-list,
.process-list {
	padding-left: 1.25rem;
	margin: 0;
	display: flex;
	flex-direction: column;
	gap: 1rem;
}

.framework-list strong,
.process-list strong {
	color: var(--text-primary);
}

.process-list li span {
	display: block;
	color: var(--text-muted);
	font-size: 0.95rem;
	margin-top: 0.25rem;
}

.engineering-bridge {
	background: var(--bg-e-bridge);
	color: var(--text-bridge);
	border: 1px solid #1e293b;
	padding: 1.5rem 2rem;
	border-radius: 0.75rem;
	font-size: 1.1rem;
	font-weight: 500;
	text-align: center;
}

.engineering-bridge p {
	margin: 0;
	font-weight: inherit;
}

#bg-parent {
	position: absolute;
	display: flex;
	inset: 0;
	z-index: -1;
	width: 100%;
	height: 100%;
	opacity: 0.1;
}

:root[data-theme='dark'] #bg-parent {
	opacity: 0.2;
}

.one,
.two {
	width: 100%;
	height: 100%;
}

.one {
	transform: translateY(-20%) translateX(12%) scaleX(1.5) scaleY(1.25);
	background: radial-gradient(circle, rgb(213 0 255 / 45%) 0%, rgba(2, 6, 24, 0) 60%);
}

:root[data-theme='dark'] .one {
	background: radial-gradient(circle, rgb(253 0 255 / 50%) 0%, rgba(2, 6, 24, 0) 60%);
}

.two {
	transform: translateY(15%) translateX(-15%) scaleX(1.75) scaleY(1.25);
	background: radial-gradient(circle, rgb(0 112 255 / 90%) 0%, rgba(2, 6, 24, 0) 55%);
}

:root[data-theme='dark'] .two {
	background: radial-gradient(circle, rgb(0 112 255 / 70%) 0%, rgba(2, 6, 24, 0) 55%);
}
</style>
