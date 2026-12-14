
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact({ contact = {} }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          text: form.message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setStatus("Message sent successfully!");
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus(error.message || "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="theme-bg px-6 py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] theme-accent">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold theme-text sm:text-5xl">
            Let's Work <span className="theme-accent">Together.</span>
          </h2>

          <p className="mt-5 max-w-xl theme-muted">
            Have a project or opportunity in mind? Feel free to contact me.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-8 text-2xl font-bold theme-text">
              Contact Information
            </h3>

            <div className="space-y-6">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 theme-muted transition hover:text-[var(--accent)]"
              >
                <Mail className="theme-accent" size={23} />
                <span>{contact.email}</span>
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-4 theme-muted transition hover:text-[var(--accent)]"
              >
                <Phone className="theme-accent" size={23} />
                <span>{contact.phone}</span>
              </a>

              <div className="flex items-center gap-4 theme-muted">
                <MapPin className="theme-accent" size={23} />
                <span>{contact.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <h4 className="mb-5 font-semibold theme-text">
                Follow Me
              </h4>

              <div className="flex gap-4">
                {contact.github && (
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-color)] theme-muted transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-black"
                  >
                    <FaGithub size={22} />
                  </a>
                )}

                {contact.linkedin && (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-color)] theme-muted transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-black"
                  >
                    <FaLinkedin size={22} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="theme-card rounded-2xl p-6 sm:p-8"
          >
            <h3 className="mb-7 text-2xl font-bold theme-text">
              Send Me a Message
            </h3>

            <div className="space-y-5">
              {["name", "email", "subject"].map((field) => (
                <div key={field}>
                  <label className="mb-2 block text-sm capitalize theme-muted">
                    {field}
                  </label>

                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 theme-text outline-none transition focus:border-[var(--accent)]"
                    placeholder={`Enter your ${field}`}
                  />
                </div>
              ))}

              <div>
                <label className="mb-2 block text-sm theme-muted">
                  Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 theme-text outline-none transition focus:border-[var(--accent)]"
                  placeholder="Write your message..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl theme-button px-6 py-4 font-bold transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={18} />
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 text-sm theme-accent"
              >
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
