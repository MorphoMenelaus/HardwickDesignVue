<script setup>
import Copyright from '@/components/Copyright.vue';
</script>

<template>
	<main>
		<div id="page-layout">
			<h1 class="page-header amaranth">Custom Responsive Web Design</h1>
		</div>
		<div class="two-panel-grid">
			<div class="two-panel-item">
				<h2 class="panel-header amaranth top-header">Custom Web Architecture Built for Speed and Clarity</h2>
				<div class="panel-inner">
					<h4 class="summary">
						A great story falls flat if your website is slow, confusing, or inaccessible. I build fast, custom websites from the ground up
						using clean, semantic code and WCAG accessibility standards—giving your customers a seamless experience on any device while
						providing search engines the structure they reward.
					</h4>
					<picture>
						<source srcset="/img/BannerWebDevAd.webp" type="image/webp" />
						<source srcset="/img/BannerWebDevAd.jpg" type="image/jpeg" />
						<img
							src="/img/BannerWebDevAd.jpg"
							class="website-image"
							alt="Custom Fully Resposive Web Development for all devices and browsers"
							title="Custom Fully Resposive Web Development for all devices and browsers"
						/>
					</picture>
				</div>
			</div>
			<div class="two-panel-item">
				<h2 class="panel-header amaranth top-header">Headless WordPress + Vue 3 & React Architecture</h2>
				<div class="panel-inner">
					<h4 class="summary">
						You shouldn't have to throw away years of content—or retrain your team on a new dashboard—just to get a fast, modern website.
						Using this photography archive as a live production testbed, I decoupled the WordPress CMS from the front end, pairing a
						familiar content editor with a custom Vue 3 and React interface built for speed.
					</h4>
					<picture>
						<source srcset="/img/misc_home.webp" type="image/webp" />
						<source srcset="/img/misc_home.jpg" type="image/jpeg" />
						<img src="/img/misc_home.jpg" class="website-image" alt="CSH Photography Website" />
					</picture>
				</div>
			</div>
		</div>

		<div class="two-panel-grid">
			<div class="two-panel-item">
				<h2 class="panel-header amaranth top-header">Interactive Vue 3 Application Architecture</h2>
				<div class="panel-inner">
					<h4 class="summary">
						Built to demonstrate how complex data and relational databases translate into a clean, responsive user experience. This
						single-page application pairs modular Vue 3 components with accessible UI patterns—delivering instant page transitions without
						bloated templates.
					</h4>
					<!-- <div v-if="selectedPost">
						<h2 v-html="cleanHtmlAnchors(selectedPost.title.rendered)"></h2>
						<div v-html="cleanHtmlAnchors(selectedPost.content.rendered)"></div>
					</div> -->
					<picture>
						<source srcset="/img/cshardwick.com_chartjs.webp" type="image/webp" />
						<source srcset="/img/cshardwick.com_chartjs.jpg" type="image/jpeg" />
						<img src="/img/cshardwick.com_chartjs.jpg" class="website-image" alt="CSH Photography Website" />
					</picture>
				</div>
			</div>
			<div class="two-panel-item">
				<h2 class="panel-header amaranth top-header">Gary's Plastic Place &mdash; loyal client since 2012</h2>
				<div class="panel-inner">
					<h4 class="summary">
						Designed to showcase custom tradeshow, POP, and food service displays alongside raw sheet stock—structured with clean JSON-LD
						schema so buyers can find specific products fast.
					</h4>
					<picture>
						<source srcset="/img/gpp_home.webp" type="image/webp" />
						<source srcset="/img/gpp_home.jpg" type="image/jpeg" />
						<img src="/img/gpp_home.jpg" class="website-image" alt="Gary's Plastic Place Website" />
					</picture>
					<hr />
					<h2 class="panel-header amaranth top-header">Websites That Generate Trust and Deliver Leads</h2>
					<h4 class="summary">
						Built for long-term reliability and easy customer action, pairing interactive location mapping and streamlined inquiry forms
						with full WCAG Level AA accessibility.
					</h4>
					<picture>
						<source srcset="/img/GPP.webp" type="image/webp" />
						<source srcset="/img/GPP.jpg" type="image/jpeg" />
						<img src="/img/GPP.jpg" class="website-image" alt="Gary's Plastic Place Website" />
					</picture>
				</div>
			</div>
		</div>
		<div class="two-panel-grid">
			<div class="two-panel-item">
				<h2 class="panel-header amaranth top-header">
					<a href="https://blog.chrisshardwick.com/" rel="noreferrer" title="CSH Photography" target="_blank">CSH Photography Blog</a>
				</h2>
				<div class="panel-inner">
					<h4 class="summary">
						This photography blog is a WordPress&dash;based website. When a client prefers a WordPress CMS, that can be accommodated. Using
						customized themes or a theme of your choice, any need can be met.
					</h4>
					<h4 class="summary">I also consult on WordPress setups and customizations.</h4>
					<picture>
						<source srcset="/img/CSSH.webp" type="image/webp" />
						<source srcset="/img/CSSH.jpg" type="image/jpeg" />
						<img src="/img/CSSH.jpg" class="website-image" alt="CSH Photography Website" />
					</picture>
				</div>
			</div>
			<div class="two-panel-item">
				<h2 class="panel-header amaranth top-header">
					<a href="https://cshardwick.com/" rel="noreferrer" title="Chris Hardwick Frontend Developer" target="_blank"
						>Chris Hardwick Vue 3 Demo Portfolio</a
					>
				</h2>
				<div class="panel-inner">
					<h4 class="summary"></h4>
					<h4 class="summary">
						Creative and experienced front-end and web application developer with over 10 years of experience building fluid, modern,
						responsive user experiences. Blending a strong background in graphic design, intuitive user interface architecture, and
						extensive experience in relational database optimization, I seamlessly integrate user connections to the data supporting modern
						web applications.
					</h4>
					<picture>
						<source srcset="/img/cshardwick_screenshot.webp" type="image/webp" />
						<source srcset="/img/cshardwick_screenshot.jpg" type="image/jpeg" />
						<img src="/img/cshardwick_screenshot.jpg" class="website-image" alt="CSH Photography Website" />
					</picture>
				</div>
			</div>
		</div>
		<!-- <div class="two-panel-grid">
			<div class="two-panel-item">
				<h2 class="panel-header"></h2>
				<div class="panel-inner">
					<p></p>
				</div>
			</div>
			<div class="two-panel-item">
				<h2 class="panel-header"></h2>
				<div class="panel-inner">
					<p></p>
				</div>
			</div>
		</div> -->
		<Copyright />
	</main>
</template>

<style scoped>
.panel-inner a,
.panel-header a {
	color: inherit;
}

.panel-inner a:hover,
.panel-header a:hover {
	color: #b3dbff;
}

#view {
	padding: 0 1em;
}

.two-panel-grid {
	width: 100%;
	display: grid;
	margin: 1em auto;
	row-gap: 1em;
}

.two-panel-item {
	padding: 1em;
	/* background-color: var(--pdf-viewer-bg); */
	border: 1px solid var(--border-color);
	border-radius: 0.8em;
	height: 100%;
	background: var(--bg-surface);
}

.panel-header {
	font-size: 2.5em;
	text-align: center;
}

.panel-header {
	font-size: 1.6em;
	font-weight: bold;
	margin-bottom: 1em;
}

.top-header {
	font-size: 1.8em;
	width: 90%;
	margin: 1rem auto;
}

.website-image {
	width: 100%;
	border-radius: 12px;
	border: 1px #333 solid;
	margin: 1em auto;
}

p {
	text-indent: 1.5em;
	margin-bottom: 0.5em;
}

hr {
	margin: 1rem 15% 2rem;
}

@media (max-width: 1023px) {
	.page-header {
		font-size: 2.2em;
	}
}

@media (min-width: 1024px) {
	.top-header {
		font-size: 2.2em;
	}

	.two-panel-grid {
		grid-template-columns: repeat(2, 1fr);
		gap: 1em;
	}
}
</style>
