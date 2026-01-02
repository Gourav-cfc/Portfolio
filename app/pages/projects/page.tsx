"use client";

import { motion } from "framer-motion";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-32 px-6 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-10"
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {[1, 2].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl bg-white/5 border border-white/10"
          >
            <h3 className="text-xl font-semibold mb-2">
              Project Title
            </h3>
            <p className="text-gray-400">
              Short description of the project and technologies used.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
