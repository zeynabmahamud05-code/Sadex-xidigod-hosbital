import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

// 1️⃣ Supabase Client — Banaanka component-ka
const supabaseUrl = "https://YOUR_SUPABASE_URL";
const supabaseKey = "YOUR_SUPABASE_ANON_KEY";
const supabase = createClient(supabaseUrl, supabaseKey);

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    service: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // 2️⃣ Handle Change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3️⃣ Handle Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ➤ Insert into Supabase
      const { error } = await supabase.from("contact_submissions").insert([
        {
          name: formData.name,
          phone: formData.phone,
          city: formData.city || "Muqdisho",
          service_needed: formData.service,
          message: formData.message,
        },
      ]);

      if (error) throw error;

      // ➤ WhatsApp Message
      const waNumber = "252907180055";
      const waText = encodeURIComponent(
        `Magaca: ${formData.name}\n` +
        `Telefoon: ${formData.phone}\n` +
        `Magaalada: ${formData.city}\n` +
        `Adeegga: ${formData.service}\n` +
        `Fariin: ${formData.message}`
      );

      const waLink = `https://wa.me/${waNumber}?text=${waText}`;
      window.open(waLink, "_blank");

      // Reset
      setSuccess(true);
      setFormData({
        name: "",
        phone: "",
        city: "",
        service: "",
        message: "",
      });
    } catch (err) {
      console.error("FORM ERROR:", err);
      alert("Khalad ayaa dhacay. Fadlan dib isku day.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-4 space-y-4">

      <input
        type="text"
        name="name"
        placeholder="Magacaaga"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded"
      />

      <input
        type="tel"
        name="phone"
        placeholder="Telefoonka"
        value={formData.phone}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded"
      />

      <input
        type="text"
        name="city"
        placeholder="Magaalada"
        value={formData.city}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded"
      />

      <input
        type="text"
        name="service"
        placeholder="Adeegga aad rabto"
        value={formData.service}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded"
      />

      <textarea
        name="message"
        placeholder="Fariintaada"
        value={formData.message}
        onChange={handleChange}
        required
        className="w-full p-2 border rounded"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-600 text-white py-2 rounded hover:opacity-90"
      >
        {loading ? "Diraya..." : "Dir Fariinta"}
      </button>

      {success && <p className="text-green-600">Fariinta waa la diray!</p>}
    </form>
  );
};

export default ContactForm;
