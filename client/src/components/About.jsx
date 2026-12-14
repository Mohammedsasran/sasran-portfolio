import { motion } from "framer-motion";

export default function About({ data }) {
  return (
    <section
      id="about"
      className="bg-[#0a0a0a] px-6 py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            About <span className="text-lime-400">Me.</span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            {data.bio}
          </p>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-5"
        >
          <div className="rounded-2xl border border-white/10 bg-white/3 p-7">
            <h3 className="text-4xl font-bold text-lime-400">
              React
            </h3>
            <p className="mt-3 text-gray-400">
              Frontend Development
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/3 p-7">
            <h3 className="text-4xl font-bold text-lime-400">
              Node.js
            </h3>
            <p className="mt-3 text-gray-400">
              Backend Development
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/3 p-7">
            <h3 className="text-4xl font-bold text-lime-400">
              MongoDB
            </h3>
            <p className="mt-3 text-gray-400">
              Database
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/3 p-7">
            <h3 className="text-4xl font-bold text-lime-400">
              UI / UX
            </h3>
            <p className="mt-3 text-gray-400">
              Web Design
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
