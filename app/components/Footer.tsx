"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relativeborder-t border-white/10"
    >
      {/* Gradient line */}
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold">
              Gourav<span className="text-cyan-400">.</span>
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              Building modern, animated web experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Gourav-cfc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              <Github size={22} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              <Linkedin size={22} />
            </a>

            <a
              href="mailto:your@email.com"
              className="text-gray-400 hover:text-white transition"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <span>© {year} Gourav Banswal. All rights reserved.</span>

          <a
            href="#home"
            className="flex items-center gap-1 hover:text-white transition"
          >
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
