
import { motion } from "framer-motion";
import { GraduationCap, CalendarDays, Award } from "lucide-react";

export default function Education({ education = [] }) {
  return (
    <section id="education" className="bg-black px-6 py-28">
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
            My Qualifications
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Education <span className="text-lime-400">& Certifications.</span>
          </h2>

          <p className="mt-5 max-w-xl text-gray-400">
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
              className="group rounded-2xl border border-white/10 bg-zinc-900/70 p-7 transition-all duration-300 hover:border-lime-400/50"
            >
              {/* Icon */}
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/10 transition-colors group-hover:bg-lime-400">
                <GraduationCap
                  size={30}
                  className="text-lime-400 transition-colors group-hover:text-black"
                />
              </div>

              {/* Details */}
              <h3 className="mb-4 text-xl font-bold text-white transition-colors group-hover:text-lime-400">
                {item.title}
              </h3>

              <div className="mb-5 flex items-start gap-2 text-sm text-gray-400">
                <Award size={17} className="mt-0.5 shrink-0 text-lime-400" />
                <span>{item.org}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <CalendarDays size={17} className="text-lime-400" />
                {item.period}
              </div>

              {/* Bottom Line */}
              <div className="mt-7 h-1 w-10 rounded-full bg-lime-400/40 transition-all duration-300 group-hover:w-full group-hover:bg-lime-400" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
