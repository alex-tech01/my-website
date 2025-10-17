<script>
	// Global styles (must exist at src/app.css)
	import "../app.css";

	// Floating WhatsApp button (must exist at src/lib/components/WhatsappButton.svelte)
	import WhatsappButton from "$lib/components/WhatsappButton.svelte";

	let year = new Date().getFullYear();
</script>

<!-- Sticky header / navbar -->
<header
	style="position:sticky; top:0; z-index:50; background:#ffffffcc; backdrop-filter:saturate(140%) blur(6px); border-bottom:1px solid #F3F4F6;"
>
	<div
		class="container"
		style="display:flex; align-items:center; justify-content:space-between; height:64px;"
	>
		<!-- Logo / brand -->
		<a
			href="/"
			style="display:flex; align-items:center; gap:10px; text-decoration:none; color:inherit;"
		>
			<div
				style="width:40px; height:40px; border-radius:10px; background:#F59E0B; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800;"
			>
				OC
			</div>
			<div style="line-height:1;">
				<div style="font-weight:800;">Okebe Constructors Company</div>
				<div style="font-size:12px; color:#6B7280; margin-top:2px;">
					From Foundation to Finish
				</div>
			</div>
		</a>

		<!-- Nav links -->
		<nav style="display:flex; gap:16px; align-items:center;">
			<a href="/services/" style="text-decoration:none; color:inherit;"
				>Services</a
			>
			<a href="/contact/" style="text-decoration:none; color:inherit;"
				>Contact</a
			>
			<a href="/quote/" class="btn">Get a Quote</a>
		</nav>
	</div>
</header>

<!-- Page content -->
<main>
	<slot />
</main>

<!-- Footer -->
<footer style="border-top:1px solid #F3F4F6;">
	<div class="container" style="padding:24px 0; color:#6B7280;">
		© {year} Okebe Constructors Company. All rights reserved.
	</div>
</footer>

<!-- Floating WhatsApp button (edit the phone number & message as needed) -->
<WhatsappButton
	phone="+254710 274 566"
	message="Hello Okebe Constructors! I'm interested in your construction services."
/>
