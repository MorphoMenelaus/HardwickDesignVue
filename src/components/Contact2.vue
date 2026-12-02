<script setup>
import { ref, computed, provide, inject, watch, onMounted, onBeforeUnmount } from 'vue';
import { sendAnalyticsEvent } from '@/dependencies/csh-libs.js';
import Notifications from '@/components/Notifications.vue';

const baseUrl = inject('baseUrl');
const reCaptchaSiteKey = inject('reCaptchaSiteKey');
const showHideLoader = inject('showHideLoader');
const notifyObject = ref({
	message: '',
	success: false,
	warning: false,
});
const disabled = ref(false);
const token = ref('');

const suggestedMessages = [
	{
		id: 0,
		buttonText: 'Website Quote',
		subject: 'I would like a website quote.',
		message: 'I would like to get some information and a quote for designing and deploying a stunning, engaging website.',
	},
	{
		id: 1,
		buttonText: 'Branding Program',
		subject: 'Can you help with my business branding?',
		message: 'How can you help my business to develop and amplify unforgettable branding?',
	},
	{
		id: 2,
		buttonText: 'Digital or Print Assets',
		subject: 'I need some vivid graphic assets for a marketing campaign.',
		message: "I need to reinforce my business' identity and create digital assets, catalogs or brochures for products and services.",
	},
];

const MAX_CHARS = 1024;
const selectedPromptId = ref(null);
const form = ref({
	name: '',
	email: '',
	phone: '',
	subject: '',
	message: '',
});

const remainingChars = computed(() => MAX_CHARS - form.value.message.length);

const applySuggestedMessage = (item) => {
	selectedPromptId.value = item.id;
	form.value.subject = item.subject;
	form.value.message = item.message;
};

const sendEmail = async () => {
	showHideLoader(true);
	disabled.value = true;
	try {
		let body = form.value;
		body.token = token.value;

		// if (!name.value || !email.value || !subject.value || !message.value) {
		// 	console.log('Please fill in all fields.');
		// 	notifyObject.value.message = 'Please fill in all fields.';
		// 	notifyObject.value.warning = true;
		// 	showHideLoader(false);
		// 	disabled.value = false;
		// 	return;
		// }

		let headerObj = new Headers();
		headerObj.append('Content-Type', 'application/json; charset=utf-8');
		let requestUrl = new URL('/api/mail', baseUrl);

		let request = new Request(requestUrl.toString(), {
			method: 'POST',
			headers: headerObj,
			body: JSON.stringify(body),
		});

		let response = await fetch(request);

		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
			notifyObject.value.message = 'Error sending email. Please try again later.';
			notifyObject.value.success = false;
		}

		const data = await response.json();
		if (data.success) {
			notifyObject.value.message = data?.message || 'Email sent successfully.';
			notifyObject.value.success = data?.success || true;
			disabled.value = false;
			form.value.name = '';
			form.value.email = '';
			form.value.phone = '';
			form.value.subject = '';
			form.value.message = '';
			selectedPromptId.value = null;
			sendAnalyticsEvent('contact_email_sent', 'contact_about_page');
		}
	} catch (error) {
		console.error('Error posting data:', error.message);
		notifyObject.value.message = 'Error sending email. Please try again later.';
		notifyObject.value.success = false;
	} finally {
		showHideLoader(false);
	}
};

const handleSubmit = async () => {
	try {
		// Ensure the reCAPTCHA API has finished loading globally
		if (!window.grecaptcha || !window.grecaptcha.enterprise) {
			console.error('reCAPTCHA script has not loaded yet.');
			return;
		}

		// Wrap execution in grecaptcha.enterprise.ready to guarantee the library is initialized
		window.grecaptcha.enterprise.ready(async () => {
			try {
				// Execute reCAPTCHA
				token.value = await window.grecaptcha.enterprise.execute(reCaptchaSiteKey, {
					action: 'sendEmail',
				});

				await sendEmail();
			} catch (error) {
				console.error('reCAPTCHA execution failed:', error);
				notifyObject.value.message = 'Error verifying reCAPTCHA. Please try again later.';
				notifyObject.value.success = false;
			}
		});
	} catch (err) {
		console.error('Email failed:', err);
		notifyObject.value.message = 'Error sending email. Please try again later.';
		notifyObject.value.success = false;
	}
};

onMounted(() => {
	if (!document.getElementById('recaptcha-script')) {
		const script = document.createElement('script');
		script.id = 'recaptcha-script';
		script.src = `https://google.com/recaptcha/enterprise.js?render=${reCaptchaSiteKey}`;
		script.async = true;
		script.defer = true;
		document.head.appendChild(script);
	}
});

onBeforeUnmount(() => {
	showHideLoader(false);
});
</script>

<template>
	<section id="contact" class="contact-section">
		<div class="container">
			<div class="contact-wrapper">
				<Notifications :notifyObject="notifyObject" />
				<div class="contact-header">
					<p class="eyebrow">Start a Conversation</p>
					<h2>Get a quote for your next project.</h2>
					<p class="lead">Tell me a bit about what you're building &mdash; or click a quick prompt below to get started.</p>
				</div>
				<form class="contact-card" @submit.prevent="handleSubmit">
					<div class="form-row-two">
						<div class="form-group">
							<label for="contact-name">Name</label>
							<input id="contact-name" v-model="form.name" type="text" placeholder="Jane Doe" required />
						</div>
						<div class="form-group">
							<label for="contact-email">Email</label>
							<input id="contact-email" v-model="form.email" type="email" placeholder="jane@company.com" required />
						</div>
					</div>
					<div class="suggested-block">
						<span class="suggested-label">Suggested Messages (Click to auto-fill):</span>
						<div class="suggested-pills">
							<button
								v-for="item in suggestedMessages"
								:key="item.id"
								type="button"
								:class="['pill-btn', { active: selectedPromptId === item.id }]"
								@click="applySuggestedMessage(item)"
							>
								{{ item.buttonText }}
							</button>
						</div>
					</div>
					<div class="form-group">
						<label for="contact-subject">Subject</label>
						<input id="contact-subject" v-model="form.subject" type="text" placeholder="What can I help you build?" required />
					</div>
					<div class="form-group">
						<div class="label-row">
							<label for="contact-message">Message</label>
							<span class="char-count" :class="{ warning: remainingChars < 100 }"> {{ remainingChars }} characters remaining </span>
						</div>
						<textarea
							id="contact-message"
							v-model="form.message"
							rows="5"
							:maxlength="MAX_CHARS"
							placeholder="Share your goals, timeline, or current website URL..."
							required
						></textarea>
					</div>
					<div class="form-footer">
						<p class="privacy-note">
							Your info will not be shared with anyone. See our
							<RouterLink to="/about#privacy" title="Privacy Policy">Privacy Policy</RouterLink>.
						</p>
						<button type="submit" class="btn btn-primary submit-btn">
							<span>Send Message</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<line x1="22" y1="2" x2="11" y2="13"></line>
								<polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
							</svg>
						</button>
					</div>
				</form>
			</div>
		</div>
	</section>
</template>

<style scoped>
.contact-section {
	padding: 5.5rem 0;
	background: var(--bg-hero-gradient);
}
.contact-wrapper {
	position: relative;
	max-width: 48rem;
	margin: 0 auto;
}
.contact-header {
	text-align: center;
	margin-bottom: 2.5rem;
}
.contact-header h2 {
	font-size: clamp(1.875rem, 3vw, 2.5rem);
	font-weight: 800;
	color: var(--text-primary);
	margin: 0 0 0.75rem;
}
.contact-card {
	background: var(--bg-surface);
	border: 1px solid var(--border-color);
	border-radius: 1rem;
	padding: 2.5rem;
	box-shadow: var(--shadow-card);
}
@media (max-width: 40rem) {
	.contact-card {
		padding: 1.5rem;
	}
}
.form-row-two {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
	gap: 1.25rem;
}
.form-group {
	margin-bottom: 1.5rem;
}
.form-group label {
	display: block;
	font-size: 0.95rem;
	font-weight: 600;
	color: var(--text-primary);
	margin-bottom: 0.45rem;
}
.label-row {
	display: flex;
	justify-content: space-between;
	align-items: baseline;
	margin-bottom: 0.45rem;
}
.label-row label {
	margin-bottom: 0;
}
.char-count {
	font-size: 0.825rem;
	color: var(--text-muted);
}
.char-count.warning {
	color: #dc2626;
	font-weight: 600;
}
input[type='text'],
input[type='email'],
textarea {
	width: 100%;
	box-sizing: border-box;
	padding: 0.75rem 1rem;
	font-size: 1rem;
	font-family: inherit;
	color: var(--text-primary);
	background-color: var(--input-bg);
	border: 1px solid var(--border-color);
	border-radius: 0.5rem;
	transition:
		border-color 0.2s ease,
		box-shadow 0.2s ease;
}
input:focus,
textarea:focus {
	outline: none;
	border-color: var(--accent);
	box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
}
/* Suggested Messages Pills */
.suggested-block {
	background: var(--bg-subtle);
	border: 1px solid var(--border-subtle);
	border-radius: 0.75rem;
	padding: 1.15rem 1.25rem;
	margin-bottom: 1.5rem;
	text-align: center;
}
.suggested-label {
	display: block;
	font-size: 0.8rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.05em;
	color: var(--text-muted);
	margin-bottom: 0.75rem;
}
.suggested-pills {
	display: flex;
	justify-content: center;
	flex-wrap: wrap;
	gap: 0.65rem;
}
.pill-btn {
	background: var(--bg-surface);
	color: var(--text-primary);
	border: 1px solid var(--border-color);
	padding: 0.5rem 1rem;
	border-radius: 999px;
	font-size: 0.875rem;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.15s ease;
}
.pill-btn:hover {
	border-color: var(--accent);
	color: var(--accent);
}
.pill-btn.active {
	background: var(--accent);
	color: #ffffff;
	border-color: var(--accent);
}
/* Form Footer */
.form-footer {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 1rem;
	margin-top: 0.5rem;
}
.privacy-note {
	font-size: 0.875rem;
	color: var(--text-muted);
	margin: 0;
}
.privacy-note a {
	color: var(--accent);
	text-decoration: underline;
}
.submit-btn {
	padding: 0.85rem 2rem;
}
</style>
