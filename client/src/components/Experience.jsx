
import { motion } from "framer-motion";
import { BriefcaseBusiness, CalendarDays } from "lucide-react";

export default function Experience({ experience = [] }) {
  return (
    <section id="experience" className="bg-black px-6 py-28">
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
            My Journey
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Work <span className="text-lime-400">Experience.</span>
          </h2>

          <p className="mt-5 max-w-xl text-gray-400">
            My professional journey and experience in web development.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="relative space-y-8 border-l border-lime-400/30 pl-6 sm:pl-10">
          {experience.map((item, index) => (
            <motion.div
              key={item._id || `${item.title}-${index}`}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative rounded-2xl border border-white/10 bg-zinc-900/70 p-6 sm:p-8 hover:border-lime-400/50 transition-colors"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-8.5 top-8 h-4 w-4 rounded-full border-4 border-black bg-lime-400 sm:-left-12.25" />

              {/* Job Title */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <BriefcaseBusiness className="text-lime-400" size={22} />
                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-lime-400 font-medium">
                    {item.org}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <CalendarDays size={17} className="text-lime-400" />
                  {item.period}
                </div>
              </div>

              {/* Responsibilities */}
              <ul className="mt-6 space-y-3">
                {item.points?.map((point, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-6 text-gray-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-400" />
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
