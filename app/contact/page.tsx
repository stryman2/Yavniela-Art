"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // הדבק את המפתח שקיבלת מ-Web3Forms בין הגרשיים כאן:
  const WEB3FORMS_KEY = "9c08e1e4-11ff-4390-b8e7-7a8dd6796bfd";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    // בדיקה בסיסית שהשדות לא ריקים
    if (!form.name || !form.email || !form.message) {
      setStatus({ success: false, message: "Please fill out all required fields." });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          subject: form.subject || "New Inquiry from Art Website",
          message: form.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ success: true, message: "Thank you! Your message has been sent successfully." });
        setForm({ name: "", email: "", subject: "", message: "" }); // איפוס הטופס
      } else {
        setStatus({ success: false, message: result.message || "Something went wrong. Please try again." });
      }
    } catch (error) {
      setStatus({ success: false, message: "Failed to send message. Please check your connection." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    "w-full bg-transparent border-b border-stone-800 py-3 text-stone-800 placeholder:text-stone-400 outline-none text-base font-light";

  const labelClass = "text-xs tracking-[0.2em] uppercase text-stone-800";

  return (
    <main className="flex-1 flex items-start justify-center px-6 py-16 md:py-24">
      <div className="w-full max-w-[600px]">
        <h1 className="text-3xl font-normal text-stone-800 mb-12 italic">
          For pricing, availability, and private acquisitions, please inquire below
        </h1>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="space-y-2">
            <label htmlFor="name" className={labelClass}>Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              className={fieldClass}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className={labelClass}>Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              className={fieldClass}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className={labelClass}>Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              className={fieldClass}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className={labelClass}>Message *</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Your message..."
              value={form.message}
              onChange={handleChange}
              className={`${fieldClass} resize-none`}
              disabled={isSubmitting}
            />
          </div>

          {status && (
            <div className={`text-sm tracking-wide ${status.success ? "text-green-600" : "text-red-600"}`}>
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 bg-[#A8C383] text-sm tracking-[0.3em] uppercase text-white font-black hover:bg-[#b6d7a8] transition-colors duration-200 mt-4 [-webkit-text-stroke:0.5px_white] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </main>
  );
}