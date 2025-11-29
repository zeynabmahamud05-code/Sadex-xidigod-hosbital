<form id="contactForm">
  <input type="text" id="name" placeholder="Magaca" required />
  <input type="text" id="phone" placeholder="Telefoonka" required />
  <input type="text" id="city" placeholder="Magaalada" required />

  <select id="gender" required>
    <option value="male">Lab</option>
    <option value="female">Dheddig</option>
  </select>

  <select id="service" required>
    <option value="Daryeelka Wadnaha">Daryeelka Wadnaha</option>
    <option value="Daryeelka Haweenka">Daryeelka Haweenka</option>
  </select>

  <textarea id="message" placeholder="Fariintaada" required></textarea>

  <button type="button" id="sendBtn">Dir WhatsApp</button>
</form>

<script>
document.getElementById("sendBtn").addEventListener("click", async function () {

    // 1️⃣ Collect form data
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const city = document.getElementById("city").value.trim();
    const gender = document.getElementById("gender").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // 2️⃣ Save to Supabase (API route)
    try {
        await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name,
                phone,
                city,
                gender,
                service_needed: service,
                message,
            }),
        });
    } catch (error) {
        console.error("Database error:", error);
    }

    // 3️⃣ Prepare WhatsApp Message
    const text =
        `Magac: ${name}\n` +
        `Telefoon: ${phone}\n` +
        `Jinsi: ${gender}\n` +
        `Magaalada: ${city}\n` +
        `Adeegga: ${service}\n` +
        `Fariin: ${message}`;

    const encoded = encodeURIComponent(text);

    // 4️⃣ WhatsApp Redirect
    window.location.href = `https://wa.me/252907180055?text=${encoded}`;
});
</script>
