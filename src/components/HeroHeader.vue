<template>
	<header class="hero">
		<div class="section-container hero-grid">
			<div class="hero-content">
				<p class="eyebrow">Custom Web Development &amp; Visual Design</p>
				<h1 class="hero-title amaranth">Websites &amp; Web Apps Built Around a Story That Converts.</h1>
				<p class="hero-subtitle">
					We combine front-end engineering with strategic visual storytelling to build fast, bespoke digital experiences—without the bloat
					or guesswork of cookie-cutter templates.
				</p>
				<div class="hero-actions">
					<a href="#contact" class="btn btn-primary">Start Your Project</a>
					<a href="#story-framework" class="btn btn-secondary">See How It Works</a>
				</div>
			</div>

			<div class="hero-visual" aria-hidden="true">
				<div class="visual-card">
					<div class="window-dots"><span></span><span></span><span></span></div>
					<div class="visual-body">
						<div class="metric-row">
							<span class="tag tag-blue">01. Clear Narrative</span>
							<span class="tag tag-green">02. Custom UI/UX</span>
						</div>
						<p class="visual-quote">“Templates arrange boxes. A clear story guides your customer from curiosity to action.”</p>
						<div class="visual-bars">
							<div class="bar bar-lg"></div>
							<div class="bar bar-md"></div>
							<div class="bar bar-sm"></div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</header>
</template>
<style scoped>
.hero {
	padding: 5rem 0;
	background: var(--bg-hero-gradient);
	border-bottom: 1px solid var(--border-subtle);
	box-shadow: 0px 0.25rem 0.25rem rgb(128 128 128 / 10%);
}

.hero-grid {
	display: grid;
	grid-template-columns: 1.25fr 0.85fr;
	gap: 3rem;
	align-items: center;
}

@media (max-width: 56rem) {
	.hero-grid {
		grid-template-columns: 1fr;
	}
}

.hero-title {
	/* font-size: clamp(2.25rem, 4vw, 3.35rem); */
	font-size: 2.25rem;
	font-weight: 800;
	line-height: 1.15;
	margin: 0 0 1.25rem;
	color: var(--text-primary);

	@media (min-width: 1024px) {
		font-size: 3rem;
	}
}

.hero-subtitle {
	font-size: 1.15rem;
	color: var(--text-secondary);
	margin: 0 0 2rem;
	max-width: 38rem;
}

.hero-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 1rem;
}

/* Hero Right Visual Card */
.visual-card {
	background: var(--bg-quote-box);
	color: var(--text-quote-box);
	border: 1px solid var(--border-color);
	border-radius: 0.875rem;
	padding: 1.5rem;
	box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.25);
}

.window-dots {
	display: flex;
	gap: 0.4rem;
	margin-bottom: 1.25rem;
}

.window-dots span {
	width: 0.65rem;
	height: 0.65rem;
	border-radius: 50%;
	background: var(--bar);
}

.metric-row {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
	margin-bottom: 1rem;
}

.tag {
	font-size: 0.75rem;
	font-weight: 700;
	padding: 0.25rem 0.65rem;
	border-radius: 3rem;
}

.tag-blue {
	background: var(--tag-blue);
	color: var(--text-tag-blue);
}

.tag-green {
	background: var(--tag-green);
	color: var(--text-tag-green);
}

.visual-quote {
	font-size: 1.05rem;
	font-weight: 500;
	margin: 0 0 1.5rem;
}

.visual-bars {
	display: flex;
	flex-direction: column;
	gap: 0.5rem;
}

.bar {
	height: 0.5rem;
	border-radius: 0.25rem;
	background: var(--bar);
}

.bar-lg {
	width: 90%;
	background: #3b82f6;
}

.bar-md {
	width: 70%;
}

.bar-sm {
	width: 50%;
}
</style>
