
import { motion } from "framer-motion";

export default function About({ data }) {
  return (
    <section
      id="about"
      className="theme-bg px-6 py-28 transition-colors duration-300"
    >
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] theme-accent">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold leading-tight theme-text sm:text-5xl">
            About <span className="theme-accent">Me.</span>
          </h2>

          <p className="mt-8 text-lg leading-8 theme-muted">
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
          {[
            { title: "React", description: "Frontend Development" },
            { title: "Node.js", description: "Backend Development" },
            { title: "MongoDB", description: "Database" },
            { title: "UI / UX", description: "Web Design" },
          ].map((item) => (
            <div
              key={item.title}
              className="theme-card rounded-2xl p-7 transition-colors duration-300"
            >
              <h3 className="text-4xl font-bold theme-accent">
                {item.title}
              </h3>
              <p className="mt-3 theme-muted">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
