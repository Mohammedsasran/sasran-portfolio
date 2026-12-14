
import { motion } from "framer-motion";
import { BriefcaseBusiness, CalendarDays } from "lucide-react";

export default function Experience({ experience = [] }) {
  return (
    <section
      id="experience"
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
            My Journey
          </p>

          <h2 className="text-4xl font-bold theme-text sm:text-5xl">
            Work <span className="theme-accent">Experience.</span>
          </h2>

          <p className="mt-5 max-w-xl theme-muted">
            My professional journey and experience in web development.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="relative space-y-8 border-l border-[var(--accent)]/30 pl-6 sm:pl-10">
          {experience.map((item, index) => (
            <motion.div
              key={item._id || `${item.title}-${index}`}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="theme-card relative rounded-2xl p-6 transition-colors hover:border-[var(--accent)]/50 sm:p-8"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-8.5 top-8 h-4 w-4 rounded-full border-4 border-[var(--bg-primary)] bg-[var(--accent)] sm:-left-12.25" />

              {/* Job Title */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <BriefcaseBusiness className="theme-accent" size={22} />
                    <h3 className="text-xl font-bold theme-text">
                      {item.title}
                    </h3>
                  </div>

                  <p className="font-medium theme-accent">
                    {item.org}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm theme-muted">
                  <CalendarDays size={17} className="theme-accent" />
                  {item.period}
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="mt-6 space-y-3">
                {item.points?.map((point, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-6 theme-muted"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
