<template>
	<section id="work" class="work-section">
		<div class="section-container">
			<div class="section-header">
				<h2 class="amaranth">How Story Meets Custom Engineering</h2>
				<p class="lead">
					Whether you need a high-converting marketing site or a complex web application, every project is built from the ground up for
					clarity, speed, and maintainability.
				</p>
			</div>
			<div class="three-col-grid">
				<article class="work-card">
					<span class="work-type">Interactive Web Applications</span>
					<h3>
						<router-link to="/websites" class="card-primary-link access"> Multi-Role SaaS &amp; Application Suites </router-link>
					</h3>
					<p>
						Custom-engineered single-page applications from user-facing client portals to admin and reporting dashboards — built with
						role-based permissions and clean data visualization.
					</p>
					<ul class="tech-tags">
						<li>Vue 3</li>
						<li>React</li>
						<li>Node JS / Express JS</li>
						<li>REST APIs</li>
						<li>Role-Based UI</li>
					</ul>
					<span class="card-link" aria-hidden="true">Explore Web Development →</span>
				</article>
				<article class="work-card">
					<span class="work-type">High-Conversion Marketing Sites</span>
					<h3>
						<router-link to="/websites" class="card-primary-link access">Custom Brand &amp; Product Platforms</router-link>
					</h3>
					<p>
						Design responsive, accessible web platforms supporting dozens of custom client sites — combining modern SEO schema, fast load
						times, and tailored visual branding.
					</p>
					<ul class="tech-tags">
						<li>Responsive UI</li>
						<li>WCAG / ADA Accessibility</li>
						<li>Technical SEO</li>
						<li>Multi-tenant Architecture</li>
					</ul>
					<span class="card-link" aria-hidden="true">View Marketing & Print Assets →</span>
				</article>
				<article class="work-card">
					<span class="work-type">Visual &amp; Technical Communication</span>
					<h3>
						<router-link to="/websites" class="card-primary-link access">Design Systems &amp; Product Collateral</router-link>
					</h3>
					<p>
						Over a decade of graphic design and technical layout experience — ensuring typography, brand assets, and user flows work
						together seamlessly across web and print.
					</p>
					<ul class="tech-tags">
						<li>UI/UX Design</li>
						<li>Brand Identity</li>
						<li>Design Systems</li>
						<li>Print & Catalog Layout</li>
					</ul>
					<span class="card-link" aria-hidden="true">View Marketing &amp; Catalog PDFs →</span>
				</article>
			</div>
		</div>
	</section>
</template>

<style scoped>
.work-section {
	padding: 5rem 0;
	background: var(--bg-subtle);
	border-top: 1px solid var(--border-subtle);
	border-bottom: 1px solid var(--border-subtle);
	box-shadow: 0px 0.25rem 0.25rem rgb(128 128 128 / 10%);
}

.three-col-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
	gap: 1.75rem;
}

.work-card {
	position: relative;
	background: var(--bg-surface);
	border: 1px solid var(--border-subtle);
	border-radius: 0.75rem;
	padding: 1.75rem;
	display: flex;
	flex-direction: column;
	box-shadow: var(--shadow-card);
	text-decoration: none;
	transition:
		transform 0.2s,
		box-shadow 0.2s,
		border-color 0.2s;
	box-shadow: 0px 0px 0px rgb(0 0 0 / 0%);
}

.work-card:hover,
.work-card:focus-visible,
.work-card:focus-within {
	box-shadow: 0px 1px 6px 2px var(--work-card-shadow);
	border-color: var(--accent);
}

@media (prefers-reduced-motion: no-preference) {
	.work-card:hover,
	.work-card:focus-visible {
		transform: scale(1.01);
	}
}

.work-type {
	font-size: 0.75rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.06em;
	color: var(--accent);
	margin-bottom: 0.5rem;
}

.work-card h3 {
	font-size: 1.2rem;
	font-weight: 700;
	color: var(--text-primary);
	margin: 0 0 0.75rem;
}

.work-card p {
	font-size: 0.95rem;
	color: var(--text-secondary);
	margin: 0 0 1.5rem;
	flex-grow: 1;
}

.tech-tags {
	list-style: none;
	padding: 0;
	margin: 0;
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 0.5rem;
}

.tech-tags li {
	font-size: 0.8rem;
	font-weight: 600;
	background: var(--bg-tint);
	color: var(--text-primary);
	padding: 0.25rem 0.65rem;
	border-radius: 0.375rem;
}

.card-link {
	text-align: center;
	background: #1d4ed8;
	color: #fff;
	width: fit-content;
	padding: 0.25rem 1rem;
	margin: 1rem auto 0;
	border-radius: 1rem;
	font-weight: 600;
}

.card-primary-link {
	color: inherit;
	text-decoration: none;
}

/* Makes the entire .work-card clickable while keeping screen-reader link text concise */
.card-primary-link::after {
	content: '';
	position: absolute;
	inset: 0;
	border-radius: 0.75rem;
}
</style>
