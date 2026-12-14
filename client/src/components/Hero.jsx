
import { motion } from "framer-motion";

export default function Hero({ data }) {
  return (
    <section
      id="home"
      className="theme-bg relative flex min-h-screen items-center overflow-hidden px-6 pt-28 transition-colors duration-300"
    >
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">

        {/* Left Content */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] theme-accent"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-extrabold leading-tight tracking-tight theme-text sm:text-6xl lg:text-7xl"
          >
            Hi, I'm
            <span className="mt-2 block theme-accent">
              {data.name}
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 text-2xl font-semibold theme-muted"
          >
            {data.role}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 max-w-xl text-base leading-8 theme-muted"
          >
            {data.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="theme-button rounded-full px-7 py-3 font-semibold hover:opacity-80"
            >
              View My Work ↗
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[var(--border-color)] px-7 py-3 font-semibold theme-text transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-[var(--accent)]/20 blur-2xl" />

            <img
              src={data.photo}
              alt={data.name}
              className="relative h-72 w-72 rounded-full border-2 border-[var(--accent)]/50 object-cover sm:h-96 sm:w-96"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
