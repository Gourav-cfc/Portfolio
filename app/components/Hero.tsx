"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { 
  Code2, Sparkles, Zap, Globe, Layers, Box, ArrowRight, 
  Github, Linkedin, Twitter, Mail, ExternalLink, Star,
  Briefcase, GraduationCap, Award, TrendingUp, Users, Coffee
} from "lucide-react";

export default function PortfolioHome() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const yRange = useTransform(scrollYProgress, [0, 1], [0, 1000]);
  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: { clientX: any; clientY: any; }) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const featuredProjects = [
    {
      title: "E-Commerce Platform",
      description: "Next.js 14 with server components, Stripe integration, and real-time inventory",
      tech: ["Next.js", "TypeScript", "Prisma", "Stripe"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
      link: "#",
      category: "Full-Stack"
    },
    {
      title: "AI Dashboard Analytics",
      description: "Real-time data visualization with ML predictions and interactive charts",
      tech: ["React", "D3.js", "Python", "TensorFlow"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      link: "#",
      category: "Data Viz"
    },
    {
      title: "SaaS Management Tool",
      description: "Multi-tenant platform with team collaboration and advanced permissions",
      tech: ["Next.js", "PostgreSQL", "Redis", "AWS"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      link: "#",
      category: "Enterprise"
    }
  ];

  const skills = [
    { name: "React/Next.js", level: 95, icon: Code2, color: "from-cyan-500 to-blue-500" },
    { name: "TypeScript", level: 90, icon: Layers, color: "from-blue-500 to-indigo-500" },
    { name: "UI/UX Design", level: 85, icon: Sparkles, color: "from-pink-500 to-purple-500" },
    { name: "Node.js/APIs", level: 88, icon: Zap, color: "from-green-500 to-emerald-500" },
    { name: "Cloud/DevOps", level: 82, icon: Globe, color: "from-orange-500 to-red-500" },
    { name: "Animations", level: 92, icon: Box, color: "from-violet-500 to-purple-500" }
  ];

  const stats = [
    { icon: Briefcase, value: "50+", label: "Projects Completed", delay: 0 },
    { icon: Users, value: "30+", label: "Happy Clients", delay: 0.1 },
    { icon: Award, value: "15+", label: "Awards Won", delay: 0.2 },
    { icon: Coffee, value: "∞", label: "Cups of Coffee", delay: 0.3 }
  ];

  const experience = [
    {
      company: "Tech Innovators Inc.",
      role: "Senior Full-Stack Developer",
      period: "2022 - Present",
      description: "Leading development of enterprise SaaS platform serving 10K+ users",
      achievements: ["Reduced load time by 60%", "Implemented CI/CD pipeline", "Mentored 5 developers"]
    },
    {
      company: "Digital Solutions Co.",
      role: "Full-Stack Developer",
      period: "2020 - 2022",
      description: "Built e-commerce platforms and custom web applications",
      achievements: ["Delivered 20+ projects", "Achieved 99.9% uptime", "Integrated payment systems"]
    },
    {
      company: "Creative Agency",
      role: "Frontend Developer",
      period: "2018 - 2020",
      description: "Crafted responsive websites and interactive experiences",
      achievements: ["Won 3 design awards", "Built 40+ landing pages", "Mastered animations"]
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.6) 0%, transparent 70%)",
            left: mousePosition.x - 250,
            top: mousePosition.y - 250,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.4, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          transform: `translateY(${scrollY * 0.5}px)`
        }}
      />

      {/* Enhanced Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl relative z-10"
        >
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-8 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-cyan-400 font-semibold text-sm tracking-wide">Available for Freelance</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none"
            style={{ fontFamily: '"Orbitron", sans-serif' }}
          >
            Hi, I'm{" "}
            <motion.span
              className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent inline-block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Gourav Banswal
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-3 mb-8 text-base md:text-lg"
          >
            {["Senior Web Developer", "Next.js Expert", "React Specialist", "UI/UX Enthusiast"].map((item, idx) => (
              <motion.span
                key={idx}
                className="px-4 py-2 bg-gray-900/50 border border-gray-800 rounded-lg text-gray-300 backdrop-blur-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-gray-400 text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Crafting exceptional digital experiences with cutting-edge technologies.
            Specialized in building scalable web applications that users love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6,182,212,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-black rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/30 flex items-center gap-2"
            >
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gray-900 border-2 border-gray-700 text-white rounded-xl font-bold text-lg hover:border-cyan-500 transition-colors"
            >
              Get in Touch
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex gap-4 justify-center mt-12"
          >
            {[
              { icon: Github, link: "#", label: "GitHub" },
              { icon: Linkedin, link: "#", label: "LinkedIn" },
              { icon: Twitter, link: "#", label: "Twitter" },
              { icon: Mail, link: "#", label: "Email" }
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.link}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-gray-900/50 border border-gray-800 rounded-lg hover:border-cyan-500 hover:bg-gray-900 transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6 text-gray-400 hover:text-cyan-400 transition-colors" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-3 bg-cyan-400 rounded-full"
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 px-6 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: stat.delay, duration: 0.6 }}
                className="relative group"
              >
                <div className="p-8 bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 text-center backdrop-blur-sm">
                  <stat.icon className="w-10 h-10 text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <div className="text-5xl font-black text-white mb-2 font-mono">{stat.value}</div>
                  <div className="text-sm text-gray-400 font-semibold tracking-wide">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100px" }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mb-6"
            />
            <h2 
              className="text-5xl md:text-6xl font-black mb-6 tracking-tighter"
              style={{ fontFamily: '"Orbitron", sans-serif' }}
            >
              Featured <span className="text-cyan-400">Projects</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Showcasing my best work in web development and design
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ y: -10 }}
                className="group relative bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-cyan-500/90 text-black text-xs font-bold rounded-full">
                    {project.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1 bg-gray-800 text-cyan-400 text-xs font-semibold rounded-full border border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:gap-3 transition-all"
                  >
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="relative py-24 px-6 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 
              className="text-5xl md:text-6xl font-black mb-6 tracking-tighter"
              style={{ fontFamily: '"Orbitron", sans-serif' }}
            >
              Technical <span className="text-cyan-400">Expertise</span>
            </h2>
            <p className="text-xl text-gray-400">
              Mastery across the full stack with modern technologies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className={`p-3 bg-gradient-to-br ${skill.color} rounded-lg group-hover:scale-110 transition-transform`}>
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-bold text-white">{skill.name}</span>
                      <span className="text-cyan-400 font-mono font-bold">{skill.level}%</span>
                    </div>
                  </div>
                </div>
                <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 
              className="text-5xl md:text-6xl font-black mb-6 tracking-tighter"
              style={{ fontFamily: '"Orbitron", sans-serif' }}
            >
              Work <span className="text-cyan-400">Experience</span>
            </h2>
            <p className="text-xl text-gray-400">
              Building exceptional products across different companies
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent" />

            {experience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`relative mb-16 ${idx % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-black transform -translate-x-1/2 shadow-lg shadow-cyan-500/50" />

                <div className="ml-16 md:ml-0 md:mr-16 p-8 bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-gray-800 rounded-2xl hover:border-cyan-500/50 transition-all backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <GraduationCap className="w-6 h-6 text-cyan-400" />
                    <span className="text-cyan-400 font-bold text-sm">{exp.period}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <p className="text-lg text-gray-400 mb-4 font-semibold">{exp.company}</p>
                  <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, achIdx) => (
                      <div key={achIdx} className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-400 text-sm">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 bg-gradient-to-br from-gray-900 to-black border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 
              className="text-5xl md:text-7xl font-black tracking-tighter leading-none"
              style={{ fontFamily: '"Orbitron", sans-serif' }}
            >
              Let's Build Something
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Amazing Together
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Ready to turn your ideas into reality? I'm available for freelance projects
              and exciting collaborations.
            </p>
            <motion.div
              className="flex flex-wrap gap-4 justify-center pt-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(6,182,212,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-black rounded-xl font-black text-lg shadow-lg shadow-cyan-500/30 flex items-center gap-2"
              >
                Start a Project
                <ArrowRight className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-gray-900 border-2 border-gray-700 text-white rounded-xl font-black text-lg hover:border-cyan-500 transition-colors"
              >
                Download CV
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Sora:wght@400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Sora', sans-serif;
        }
      `}</style>
    </div>
  );
}