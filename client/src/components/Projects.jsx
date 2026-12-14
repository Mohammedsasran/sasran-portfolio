
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export default function Projects({ projects = [] }) {
  return (
    <section
      id="projects"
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
            My Work
          </p>

          <h2 className="text-4xl font-bold theme-text sm:text-5xl">
            Featured <span className="theme-accent">Projects.</span>
          </h2>

          <p className="mt-5 max-w-xl theme-muted">
            A selection of projects I've built using modern web technologies.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project._id || project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="theme-card group overflow-hidden rounded-2xl transition-all duration-300 hover:border-[var(--accent)]/50"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden bg-[var(--bg-secondary)]">
                <div className="absolute inset-0 flex items-center justify-center text-sm theme-muted">
                  Project Preview
                </div>

                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="relative z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}

                <div className="absolute inset-0 z-20 bg-linear-to-t from-black/60 to-transparent opacity-60" />
              </div>

              {/* Project Details */}
              <div className="p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold theme-text transition-colors group-hover:text-[var(--accent)]">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="shrink-0 theme-accent"
                  />
                </div>

                <p className="mb-5 text-sm leading-6 theme-muted">
                  {project.points?.join(" ")}
                </p>

                {/* Technologies */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.stack?.split("·").map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-3 py-1 text-xs theme-accent"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full theme-button px-5 py-2.5 text-sm font-semibold transition hover:opacity-80"
                  >
                    View Project
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
