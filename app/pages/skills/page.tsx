"use client"
import { useState } from "react";
import { Code2, Database, Palette, GitBranch, Sparkles, TrendingUp, Award, Zap, CheckCircle2, Brain, Target, Rocket } from "lucide-react";

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Code2,
    color: "from-cyan-400 to-blue-500",
    skills: [
      { 
        name: "JavaScript", 
        level: 95, 
        icon: "⚡",
        description: "Core scripting language for web development",
        yearsOfExp: "5+ years"
      },
      { 
        name: "React.js", 
        level: 92, 
        icon: "⚛️",
        description: "Frontend JavaScript library for building UIs",
        yearsOfExp: "4+ years"
      },
      { 
        name: "Redux", 
        level: 88, 
        icon: "🔄",
        description: "State management library for React applications",
        yearsOfExp: "3+ years"
      },
      { 
        name: "TypeScript", 
        level: 90, 
        icon: "📘",
        description: "Strongly typed superset of JavaScript",
        yearsOfExp: "3+ years"
      },
      { 
        name: "Next.js", 
        level: 89, 
        icon: "▲",
        description: "React framework for production applications",
        yearsOfExp: "3+ years"
      }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: Database,
    color: "from-purple-400 to-pink-500",
    skills: [
      { 
        name: "Node.js", 
        level: 91, 
        icon: "🟢",
        description: "JavaScript runtime environment",
        yearsOfExp: "4+ years"
      },
      { 
        name: "MongoDB", 
        level: 87, 
        icon: "🍃",
        description: "NoSQL database program",
        yearsOfExp: "3+ years"
      },
      { 
        name: "REST API", 
        level: 93, 
        icon: "🔌",
        description: "RESTful API design and implementation",
        yearsOfExp: "4+ years"
      }
    ]
  },
  {
    id: "styling",
    title: "Styling & Design",
    icon: Palette,
    color: "from-pink-400 to-rose-500",
    skills: [
      { 
        name: "Tailwind CSS", 
        level: 94, 
        icon: "🎨",
        description: "Utility-first CSS framework",
        yearsOfExp: "3+ years"
      },
      { 
        name: "Material UI", 
        level: 86, 
        icon: "📦",
        description: "React component library",
        yearsOfExp: "3+ years"
      },
      { 
        name: "Sass", 
        level: 85, 
        icon: "💅",
        description: "CSS preprocessor scripting language",
        yearsOfExp: "4+ years"
      }
    ]
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: GitBranch,
    color: "from-orange-400 to-red-500",
    skills: [
      { 
        name: "Git & GitHub", 
        level: 92, 
        icon: "🐙",
        description: "Version control and collaboration",
        yearsOfExp: "5+ years"
      }
    ]
  }
];

const achievements = [
  { icon: Rocket, label: "50+ Projects", color: "text-cyan-400" },
  { icon: Award, label: "10+ Certifications", color: "text-purple-400" },
  { icon: TrendingUp, label: "5+ Years Experience", color: "text-pink-400" },
  { icon: CheckCircle2, label: "100% Client Satisfaction", color: "text-green-400" }
];

export default function EnterpriseSkillsPage() {
  const [activeCategory, setActiveCategory] = useState("frontend");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const activeSkills = skillCategories.find(cat => cat.id === activeCategory)?.skills || [];
  const activeCategoryData = skillCategories.find(cat => cat.id === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-semibold text-cyan-400">Technical Expertise</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Skills & 
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Technologies
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Mastering cutting-edge technologies to build exceptional digital experiences. 
            From frontend frameworks to backend systems, delivering enterprise-grade solutions.
          </p>
        </div>

        {/* Achievement Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300" />
                <div className="relative p-6 bg-slate-900/80 backdrop-blur-xl border border-slate-800/50 rounded-2xl hover:border-slate-700/50 transition-all">
                  <Icon className={`w-8 h-8 ${achievement.color} mb-3`} />
                  <p className="text-sm font-semibold text-white">{achievement.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-6 py-3 rounded-xl font-semibold text-sm transition-all group ${
                  activeCategory === category.id
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {activeCategory === category.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-xl border border-cyan-500/30" />
                )}
                <div className="relative flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span>{category.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="relative">
          <div className={`absolute -inset-4 bg-gradient-to-r ${activeCategoryData?.color} opacity-5 blur-3xl rounded-3xl`} />
          
          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="group relative"
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />
                
                <div className="relative p-6 bg-slate-900/80 backdrop-blur-xl border border-slate-800/50 rounded-2xl hover:border-slate-700/50 transition-all h-full">
                  {/* Skill Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center text-2xl border border-slate-700/50 group-hover:scale-110 transition-transform">
                        {skill.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-500 group-hover:bg-clip-text transition-all">
                          {skill.name}
                        </h3>
                        <p className="text-xs text-cyan-400 font-semibold">{skill.yearsOfExp}</p>
                      </div>
                    </div>
                    
                    <div className="px-3 py-1 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full">
                      <span className="text-sm font-bold text-cyan-400">{skill.level}%</span>
                    </div>
                  </div>

                  {/* Skill Description */}
                  <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                    {skill.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="relative">
                    <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${activeCategoryData?.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: hoveredSkill === skill.name ? `${skill.level}%` : "0%"
                        }}
                      />
                    </div>
                    <div className="flex justify-between mt-2 text-xs">
                      <span className="text-slate-500">Proficiency</span>
                      <span className={`font-semibold bg-gradient-to-r ${activeCategoryData?.color} bg-clip-text text-transparent`}>
                        {hoveredSkill === skill.name ? `${skill.level}%` : "Expert"}
                      </span>
                    </div>
                  </div>

                  {/* Hover Effect Badge */}
                  {hoveredSkill === skill.name && (
                    <div className="absolute -top-2 -right-2 px-3 py-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-500/50 animate-bounce">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative mt-20 text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 blur-3xl" />
          
          <div className="relative p-12 bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-3xl">
            <Brain className="w-16 h-16 mx-auto mb-6 text-cyan-400" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Let's collaborate and bring your ideas to life with cutting-edge technologies and best practices.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/pages/projects"
                className="relative group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl blur opacity-40 group-hover:opacity-70 transition duration-300" />
                <div className="relative px-8 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2">
                  <Target className="w-5 h-5" />
                  <span>View Projects</span>
                </div>
              </a>
              
              <a
                href="/pages/contact"
                className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <Rocket className="w-5 h-5" />
                <span>Get In Touch</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}