<template>
	<footer class="site-footer">
		<p class="copyright-notice">
			<span>Website design by</span>
			<RouterLink to="/about#contact" class="access" target="_blank" rel="noopener noreferrer">
				<picture>
					<source type="image/webp" srcset="/icons/CSHorb-0border-32.webp" width="32" height="32" />
					<source type="image/png" srcset="/icons/CSHorb-0border-32.png" width="32" height="32" />
					<img src="/icons/CSHorb-0border-32.png" alt="" width="32" height="32" />
				</picture>
				<span>Hardwick Design</span>
				<span class="sr-only"> (opens in a new tab)</span>
			</RouterLink>
		</p>
		<p class="text-center">Based in Metro Atlanta, serving businesses nationwide</p>
		<small class="text-center copyright"> Copyright &copy; {{ new Date().getFullYear() }} Chris Hardwick, All Rights Reserved. </small>
	</footer>
</template>

<style scoped>
.copyright-notice {
	display: flex;
	flex-flow: row nowrap;
	justify-content: center;
	align-items: center;
	margin-top: 1em;
}

.copyright-notice a {
	display: flex;
	align-items: center;
	margin-left: 0.25em;
}

.copyright-notice a img {
	margin-right: 0.25em;
}

.copyright {
	display: block;
	margin-bottom: 1em;
}

a {
	color: #1d4ed8;
	font-weight: 600;
}
</style>
