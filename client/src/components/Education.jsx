
import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, Award } from "lucide-react";

export default function Education({ education = [] }) {
  return (
    <section
      id="education"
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
            My Qualifications
          </p>

          <h2 className="text-4xl font-bold theme-text sm:text-5xl">
            Education <span className="theme-accent">& Certifications.</span>
          </h2>

          <p className="mt-5 max-w-xl theme-muted">
            My academic background and professional qualifications.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {education.map((item, index) => (
            <motion.div
              key={item._id || `${item.title}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="theme-card group rounded-2xl p-7 transition-all duration-300 hover:border-[var(--accent)]/50"
            >
              {/* Icon */}
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/10 transition-colors group-hover:bg-[var(--accent)]">
                <GraduationCap
                  size={30}
                  className="theme-accent transition-colors group-hover:text-black"
                />
              </div>

              {/* Details */}
              <h3 className="mb-4 text-xl font-bold theme-text transition-colors group-hover:text-[var(--accent)]">
                {item.title}
              </h3>

              <div className="mb-5 flex items-start gap-2 text-sm theme-muted">
                <Award size={17} className="mt-0.5 shrink-0 theme-accent" />
                <span>{item.org}</span>
              </div>

              <div className="flex items-center gap-2 text-sm theme-muted">
                <CalendarDays size={17} className="theme-accent" />
                {item.period}
              </div>

              {/* Bottom Line */}
              <div className="mt-7 h-1 w-10 rounded-full bg-[var(--accent)]/40 transition-all duration-300 group-hover:w-full group-hover:bg-[var(--accent)]" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
