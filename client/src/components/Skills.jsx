
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
} from "react-icons/si";

const skillDetails = {
  React: { icon: SiReact, category: "Frontend" },
  "Next.js": { icon: SiNextdotjs, category: "Frontend" },
  JavaScript: { icon: SiJavascript, category: "Programming" },
  HTML5: { icon: SiHtml5, category: "Frontend" },
  CSS3: { icon: SiCss, category: "Styling" },
  "Tailwind CSS": { icon: SiTailwindcss, category: "Styling" },
  "Framer Motion": { icon: SiFramer, category: "Animation" },
  "Node.js": { icon: SiNodedotjs, category: "Backend" },
  "Express.js": { icon: SiExpress, category: "Backend" },
  MongoDB: { icon: SiMongodb, category: "Database" },
  Git: { icon: SiGit, category: "Tools" },
  GitHub: { icon: SiGithub, category: "Tools" },
};

export default function Skills({ skills = [] }) {
  return (
    <section
      id="skills"
      className="theme-bg px-6 py-28 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] theme-accent">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold theme-text sm:text-5xl">
            Technical <span className="theme-accent">Skills.</span>
          </h2>

          <p className="mt-5 max-w-xl theme-muted">
            Technologies and tools I use to build modern web applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skillDetails[skill]?.icon;
            const category = skillDetails[skill]?.category || "Technology";

            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 transition-all duration-300 hover:border-[var(--accent)]/60"
              >
                {/* Glow Effect */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--accent)]/5 blur-2xl transition-all group-hover:bg-[var(--accent)]/20" />

                {/* Technology Logo */}
                <div className="relative mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--accent)]">
                  {Icon && (
                    <Icon
                      size={32}
                      className="text-[var(--accent)] transition-colors group-hover:text-black"
                    />
                  )}
                </div>

                <h3 className="relative text-lg font-bold theme-text">
                  {skill}
                </h3>

                <p className="relative mt-2 text-sm theme-muted">
                  {category}
                </p>

                {/* Bottom Animation */}
                <div className="mt-5 h-1 w-8 rounded-full bg-[var(--accent)]/40 transition-all duration-300 group-hover:w-full group-hover:bg-[var(--accent)]" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
