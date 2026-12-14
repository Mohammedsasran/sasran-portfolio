import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";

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
    <section id="contact" className="bg-black px-6 py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Let's Work <span className="text-lime-400">Together.</span>
          </h2>

          <p className="mt-5 max-w-xl text-gray-400">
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
            <h3 className="mb-8 text-2xl font-bold text-white">
              Contact Information
            </h3>

            <div className="space-y-6">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 text-gray-300 transition hover:text-lime-400"
              >
                <Mail className="text-lime-400" size={23} />
                <span>{contact.email}</span>
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-4 text-gray-300 transition hover:text-lime-400"
              >
                <Phone className="text-lime-400" size={23} />
                <span>{contact.phone}</span>
              </a>

              <div className="flex items-center gap-4 text-gray-300">
                <MapPin className="text-lime-400" size={23} />
                <span>{contact.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <h4 className="mb-5 font-semibold text-white">Follow Me</h4>

              <div className="flex gap-4">
                {contact.github && (
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-gray-300 transition hover:border-lime-400 hover:bg-lime-400 hover:text-black"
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
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-gray-300 transition hover:border-lime-400 hover:bg-lime-400 hover:text-black"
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
            className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 sm:p-8"
          >
            <h3 className="mb-7 text-2xl font-bold text-white">
              Send Me a Message
            </h3>

            <div className="space-y-5">
              {["name", "email", "subject"].map((field) => (
                <div key={field}>
                  <label className="mb-2 block text-sm capitalize text-gray-400">
                    {field}
                  </label>

                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none transition focus:border-lime-400"
                    placeholder={`Enter your ${field}`}
                  />
                </div>
              ))}

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full resize-none rounded-xl border border-white/10 bg-black px-4 py-3 text-white outline-none transition focus:border-lime-400"
                  placeholder="Write your message..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-lime-400 px-6 py-4 font-bold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={18} />
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 text-sm text-lime-400"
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
