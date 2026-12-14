
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export default function Projects({ projects = [] }) {
  return (
    <section id="projects" className="bg-black px-6 py-28">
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
            My Work
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Featured <span className="text-lime-400">Projects.</span>
          </h2>

          <p className="mt-5 max-w-xl text-gray-400">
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
              className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 transition-all duration-300 hover:border-lime-400/50"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden bg-zinc-800">
                <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-500">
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
                  <h3 className="text-xl font-bold text-white transition-colors group-hover:text-lime-400">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="shrink-0 text-lime-400"
                  />
                </div>

                <p className="mb-5 text-sm leading-6 text-gray-400">
                  {project.points?.join(" ")}
                </p>

                {/* Technologies */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.stack?.split("·").map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-xs text-lime-400"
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
                    className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime-300"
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
