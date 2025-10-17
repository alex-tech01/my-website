<script>
    let status = "";
    async function submit(e) {
        e.preventDefault();
        // Placeholder: show success locally.
        // (If you want email delivery, I’ll wire Formspree or a tiny serverless function next.)
        status = "Thanks! We’ll call you shortly.";
        e.currentTarget.reset();
    }
</script>

<main class="container" style="padding:32px 0; max-width:760px;">
    <h1>Request a Quote</h1>
    <p style="color:#6b7280">
        Tell us about your project and preferred timeline.
    </p>

    <form on:submit={submit} class="card" style="display:grid; gap:12px;">
        <div
            style="display:grid; gap:12px; grid-template-columns:repeat(2,minmax(0,1fr));"
        >
            <input
                name="name"
                required
                placeholder="Full name"
                style="padding:12px;border-radius:10px;border:1px solid #E5E7EB;"
            />
            <input
                name="phone"
                required
                placeholder="Phone number"
                style="padding:12px;border-radius:10px;border:1px solid #E5E7EB;"
            />
        </div>

        <input
            name="email"
            type="email"
            placeholder="Email (optional)"
            style="padding:12px;border-radius:10px;border:1px solid #E5E7EB;"
        />

        <select
            name="service"
            style="padding:12px;border-radius:10px;border:1px solid #E5E7EB;"
        >
            <option>Foundation & Groundworks</option>
            <option>Structural Framing</option>
            <option>Roofing & Waterproofing</option>
            <option>Finishes & Interiors</option>
            <option>Compound Works</option>
            <option>Drainage & Utilities</option>
            <option>Renovations / Extensions</option>
        </select>

        <textarea
            name="details"
            rows="4"
            placeholder="Brief project details…"
            style="padding:12px;border-radius:10px;border:1px solid #E5E7EB;"
        ></textarea>

        <div style="display:flex;gap:10px;align-items:center;">
            <button class="btn" type="submit">Request Quote</button>
            {#if status}<span style="color:#065F46;font-weight:600;"
                    >{status}</span
                >{/if}
        </div>
    </form>
</main>
