<script setup>
import { ref } from 'vue';

// Toggle state for the interactive Before/After copy showcase
const activeTab = ref('after');

const examples = {
	before: {
		badge: 'Typical AI / Template Site',
		headline: 'Welcome to Apex Logistics. We offer innovative supply chain solutions.',
		subtext:
			'With over 20 years of industry experience, our dedicated team provides reliable freight management and customized software for businesses nationwide.',
		critique:
			'Why it falls flat: Talks entirely about the company, relies on vague buzzwords, and forces the visitor to figure out how it actually helps them.',
	},
	after: {
		badge: 'Story-Driven Custom Site',
		headline: 'Stop Losing Margin to Delayed Shipments.',
		subtext:
			'Get real-time freight visibility and automated routing built around your warehouse workflow—so your team spends less time chasing tracking numbers and more time scaling.',
		critique:
			'Why it converts: Names the customer’s exact problem immediately, sets clear business stakes, and positions your service as the direct solution.',
	},
};

const scrollToId = (id) => {
	const element = document.getElementById(id);
	if (element) {
		element.scrollIntoView({
			behavior: 'smooth',
			block: 'start',
			inline: 'nearest',
		});
	}
};
</script>

<template>
	<main class="landing-page">
		<!-- SECTION 1: Decisive Static Hero (Replaces the Carousel) -->
		<header class="hero">
			<div class="container hero-grid">
				<div class="hero-content">
					<p class="eyebrow">Custom Web Development &amp; Visual Design</p>
					<h1 class="hero-title">Websites &amp; Web Apps Built Around a Story That Converts.</h1>
					<p class="hero-subtitle">
						I combine front-end engineering with strategic visual storytelling to build fast, bespoke digital experiences—without the bloat
						or guesswork of cookie-cutter templates.
					</p>
					<div class="hero-actions">
						<a href="#contact" class="btn btn-primary">Start Your Project</a>
						<a href="#story-framework" class="btn btn-secondary">See How It Works</a>
					</div>
				</div>

				<!-- Clean Visual Anchor / Code-to-Story Card -->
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

		<!-- SECTION 2: The Story Framework & Interactive Before/After Toggle -->
		<section id="story-framework" class="story-section">
			<div class="container">
				<div class="section-header">
					<h2>A Website Needs to Tell a Story</h2>
					<p class="lead">
						Any AI builder or WordPress template can assemble a webpage. Only a clear, customer-focused story earns trust and turns visitors
						into leads.
					</p>
				</div>

				<div class="two-col-grid">
					<!-- Column 1: Narrative Strategy -->
					<div class="card">
						<h3>Let me help you tell your story.</h3>
						<p class="controlling-idea"><strong>The Goal:</strong> Uncovering real solutions for your audience.</p>
						<ul class="framework-list">
							<li>
								<strong>The Hero (Your Customer):</strong> We shift the spotlight off your company bio and onto the people you serve—and the
								specific segments you want to reach.
							</li>
							<li>
								<strong>The Stakes (Their Problem):</strong> We clarify the surface-level roadblocks they face, the frustration it causes,
								and why solving it matters.
							</li>
							<li>
								<strong>The Obstacle:</strong> We identify the bad alternatives or industry confusion standing in their way—and position
								your business as the clear guide out.
							</li>
						</ul>
					</div>

					<!-- Column 2: Discovery Process -->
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

				<!-- Interactive Before/After Showcase -->
				<div class="comparison-box">
					<div class="comparison-header">
						<div>
							<h3>See the Difference in Practice</h3>
							<p>Toggle between a generic template headline and a story-driven approach:</p>
						</div>
						<div class="toggle-group" role="tablist" aria-label="Copy comparison">
							<button
								type="button"
								role="tab"
								:aria-selected="activeTab === 'before'"
								:class="['toggle-btn', { active: activeTab === 'before' }]"
								@click="activeTab = 'before'"
							>
								Before (Template)
							</button>
							<button
								type="button"
								role="tab"
								:aria-selected="activeTab === 'after'"
								:class="['toggle-btn', { active: activeTab === 'after' }]"
								@click="activeTab = 'after'"
							>
								After (Story-Driven)
							</button>
						</div>
					</div>

					<div class="preview-pane" :class="activeTab">
						<span class="preview-badge">{{ examples[activeTab].badge }}</span>
						<h4 class="preview-headline">{{ examples[activeTab].headline }}</h4>
						<p class="preview-subtext">{{ examples[activeTab].subtext }}</p>
						<p class="preview-critique">{{ examples[activeTab].critique }}</p>
					</div>
				</div>

				<!-- Engineering Bridge -->
				<div class="engineering-bridge">
					<p>
						Once your story is clear, I engineer the custom design, speed, and technical architecture required to deliver it—no bloated
						templates getting in the way.
					</p>
				</div>
			</div>
		</section>

		<!-- SECTION 3: Proof & Execution (Dual Value: Freelance Clients + Engineering Depth) -->
		<section id="work" class="work-section">
			<div class="container">
				<div class="section-header">
					<h2>How Story Meets Custom Engineering</h2>
					<p class="lead">
						Whether you need a high-converting marketing site or a complex web application, every project is built from the ground up for
						clarity, speed, and maintainability.
					</p>
				</div>

				<div class="three-col-grid">
					<article class="work-card">
						<span class="work-type">Interactive Web Applications</span>
						<h3>Multi-Role SaaS &amp; Application Suites</h3>
						<p>
							Architected and built full suites of single-page applications (Admin, Player, Cashier, and Reporting dashboards) with dynamic
							role-based permissions and clean data visualization.
						</p>
						<ul class="tech-tags">
							<li>Vue 3</li>
							<li>REST APIs</li>
							<li>Role-Based UI</li>
						</ul>
					</article>

					<article class="work-card">
						<span class="work-type">High-Conversion Marketing Sites</span>
						<h3>Custom Brand &amp; Product Platforms</h3>
						<p>
							Designed responsive, accessible web platforms supporting over a hundred custom client sites—combining modern SEO schema, fast
							load times, and tailored visual branding.
						</p>
						<ul class="tech-tags">
							<li>Responsive UI</li>
							<li>Technical SEO</li>
							<li>ADA Accessibility</li>
						</ul>
					</article>

					<article class="work-card">
						<span class="work-type">Visual &amp; Technical Communication</span>
						<h3>Design Systems &amp; Product Collateral</h3>
						<p>
							Over a decade of graphic design and technical layout experience—ensuring your typography, brand assets, and user flows work
							together seamlessly across web and print.
						</p>
						<ul class="tech-tags">
							<li>UI/UX Design</li>
							<li>Brand Identity</li>
							<li>Design Systems</li>
						</ul>
					</article>
				</div>
			</div>
		</section>
	</main>
</template>

<style scoped>
.landing-page {
	color: #1e293b;
	line-height: 1.6;
	background-color: #ffffff;
}

.container {
	max-width: 72rem;
	margin: 0 auto;
	padding: 0 1.5rem;
}

/* SECTION 1: Hero */
.hero {
	padding: 5.5rem 0 5rem;
	background: radial-gradient(circle at top right, #eff6ff 0%, #f8fafc 55%, #ffffff 100%);
	border-bottom: 1px solid #e2e8f0;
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
.eyebrow {
	font-size: 0.85rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.08em;
	color: #2563eb;
	margin: 0 0 0.75rem;
}
.hero-title {
	font-size: clamp(2.25rem, 4vw, 3.35rem);
	font-weight: 800;
	line-height: 1.15;
	margin: 0 0 1.25rem;
	color: #0f172a;
}
.hero-subtitle {
	font-size: 1.15rem;
	color: #475569;
	margin: 0 0 2rem;
	max-width: 38rem;
}
.hero-actions {
	display: flex;
	flex-wrap: wrap;
	gap: 1rem;
}
.btn {
	display: inline-block;
	padding: 0.875rem 1.75rem;
	font-size: 1rem;
	font-weight: 600;
	border-radius: 0.5rem;
	text-decoration: none;
	transition: all 0.2s ease;
}
.btn-primary {
	background-color: #2563eb;
	color: #ffffff;
	box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
}
.btn-primary:hover {
	background-color: #1d4ed8;
	transform: translateY(-1px);
}
.btn-secondary {
	background-color: #ffffff;
	color: #0f172a;
	border: 1px solid #cbd5e1;
}
.btn-secondary:hover {
	background-color: #f1f5f9;
}
/* Hero Right Visual Card */
.visual-card {
	background: #0f172a;
	color: #f8fafc;
	border-radius: 0.875rem;
	padding: 1.5rem;
	box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.15);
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
	background: #334155;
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
	border-radius: 999px;
}
.tag-blue {
	background: rgba(59, 130, 246, 0.2);
	color: #93c5fd;
}
.tag-green {
	background: rgba(16, 185, 129, 0.2);
	color: #6ee7b7;
}
.visual-quote {
	font-size: 1.05rem;
	font-weight: 500;
	color: #e2e8f0;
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
	background: #1e293b;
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
/* SECTION 2: Story Framework */
.story-section {
	padding: 5rem 0;
}
.section-header {
	max-width: 46rem;
	margin-bottom: 3rem;
}
.section-header h2 {
	font-size: clamp(1.875rem, 3vw, 2.5rem);
	font-weight: 800;
	color: #0f172a;
	margin: 0 0 0.75rem;
}
.lead {
	font-size: 1.125rem;
	color: #475569;
	margin: 0;
}
.two-col-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
	gap: 2rem;
	margin-bottom: 2.5rem;
}
.card {
	background: #ffffff;
	border: 1px solid #e2e8f0;
	border-radius: 0.75rem;
	padding: 2rem;
	box-shadow: 0 4px 6px -1px rgba(15, 23, 42, 0.04);
}
.card h3 {
	font-size: 1.35rem;
	font-weight: 700;
	color: #0f172a;
	margin: 0 0 1rem;
}
.controlling-idea {
	background: #eff6ff;
	color: #1e40af;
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
.process-list li span {
	display: block;
	color: #475569;
	font-size: 0.95rem;
	margin-top: 0.25rem;
}
/* Interactive Before/After Box */
.comparison-box {
	background: #f8fafc;
	border: 1px solid #cbd5e1;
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
	color: #0f172a;
}
.comparison-header p {
	margin: 0;
	color: #475569;
	font-size: 0.95rem;
}
.toggle-group {
	display: inline-flex;
	background: #e2e8f0;
	padding: 0.25rem;
	border-radius: 0.5rem;
}
.toggle-btn {
	border: none;
	background: transparent;
	padding: 0.5rem 1rem;
	font-size: 0.9rem;
	font-weight: 600;
	color: #475569;
	border-radius: 0.375rem;
	cursor: pointer;
	transition: all 0.15s ease;
}
.toggle-btn.active {
	background: #ffffff;
	color: #0f172a;
	box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.preview-pane {
	background: #ffffff;
	border-radius: 0.625rem;
	padding: 1.75rem;
	border-left: 4px solid #94a3b8;
	transition: border-color 0.2s ease;
}
.preview-pane.after {
	border-left-color: #2563eb;
}
.preview-badge {
	display: inline-block;
	font-size: 0.75rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	margin-bottom: 0.5rem;
	color: #64748b;
}
.preview-pane.after .preview-badge {
	color: #2563eb;
}
.preview-headline {
	font-size: 1.5rem;
	font-weight: 800;
	color: #0f172a;
	margin: 0 0 0.75rem;
}
.preview-subtext {
	font-size: 1.05rem;
	color: #334155;
	margin: 0 0 1.25rem;
}
.preview-critique {
	font-size: 0.9rem;
	color: #475569;
	background: #f1f5f9;
	padding: 0.75rem 1rem;
	border-radius: 0.5rem;
	margin: 0;
}
/* Engineering Bridge */
.engineering-bridge {
	background: #0f172a;
	color: #f8fafc;
	padding: 1.5rem 2rem;
	border-radius: 0.75rem;
	font-size: 1.1rem;
	font-weight: 500;
	text-align: center;
}
.engineering-bridge p {
	margin: 0;
}
/* SECTION 3: Proof & Execution */
.work-section {
	padding: 5rem 0;
	background: #f8fafc;
	border-top: 1px solid #e2e8f0;
}
.three-col-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
	gap: 1.75rem;
}
.work-card {
	background: #ffffff;
	border: 1px solid #e2e8f0;
	border-radius: 0.75rem;
	padding: 1.75rem;
	display: flex;
	flex-direction: column;
}
.work-type {
	font-size: 0.75rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.06em;
	color: #2563eb;
	margin-bottom: 0.5rem;
}
.work-card h3 {
	font-size: 1.2rem;
	font-weight: 700;
	color: #0f172a;
	margin: 0 0 0.75rem;
}
.work-card p {
	font-size: 0.95rem;
	color: #475569;
	margin: 0 0 1.5rem;
	flex-grow: 1;
}
.tech-tags {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem;
}
.tech-tags li {
	font-size: 0.8rem;
	font-weight: 600;
	background: #f1f5f9;
	color: #334155;
	padding: 0.25rem 0.65rem;
	border-radius: 0.375rem;
}
</style>
