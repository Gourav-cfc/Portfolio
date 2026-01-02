"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageSquare, 
  CheckCircle2, 
  Linkedin, 
  Twitter, 
  Github, 
  Calendar,
  ArrowUpRight,
  Sparkles,
  Globe,
  Building2,
  Users,
  Award,
  TrendingUp,
  Briefcase,
  Star,
  Shield,
  Zap
} from 'lucide-react';

export default function EnterpriseContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    companySize: '',
    industry: '',
    subject: '',
    message: '',
    budget: '',
    timeline: '',
    interest: [] as string[]
  });
  
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setCurrentStep(1);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        companySize: '',
        industry: '',
        subject: '',
        message: '',
        budget: '',
        timeline: '',
        interest: []
      });
    }, 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interest: prev.interest.includes(interest)
        ? prev.interest.filter(i => i !== interest)
        : [...prev.interest, interest]
    }));
  };

  const contactMethods = [
    { 
      icon: Mail, 
      label: 'Email Us', 
      value: 'hello@gourav.dev',
      link: 'mailto:hello@gourav.dev',
      description: 'Get response within 24h',
      gradient: 'from-cyan-500 to-blue-500',
      iconBg: 'bg-cyan-500/10'
    },
    { 
      icon: Phone, 
      label: 'Call Us', 
      value: '+91 555 123 4567',
      link: 'tel:+915551234567',
      description: 'Mon-Fri, 9AM-6PM IST',
      gradient: 'from-blue-500 to-purple-500',
      iconBg: 'bg-blue-500/10'
    },
    { 
      icon: MapPin, 
      label: 'Visit Us', 
      value: 'Aurangabad, MH',
      link: '#',
      description: 'Open to remote work',
      gradient: 'from-purple-500 to-pink-500',
      iconBg: 'bg-purple-500/10'
    },
    { 
      icon: Calendar, 
      label: 'Schedule Call', 
      value: 'Book Meeting',
      link: '#',
      description: 'Free 30-min consultation',
      gradient: 'from-pink-500 to-cyan-500',
      iconBg: 'bg-pink-500/10'
    }
  ];

  const stats = [
    { icon: Users, value: '500+', label: 'Clients Served' },
    { icon: Award, value: '98%', label: 'Satisfaction Rate' },
    { icon: TrendingUp, value: '5+ Years', label: 'Experience' },
    { icon: Briefcase, value: '200+', label: 'Projects Completed' }
  ];

  const interests = [
    { id: 'web', label: 'Web Development', icon: Globe },
    { id: 'mobile', label: 'Mobile Apps', icon: Phone },
    { id: 'ui', label: 'UI/UX Design', icon: Sparkles },
    { id: 'consulting', label: 'Consulting', icon: MessageSquare },
    { id: 'ecommerce', label: 'E-commerce', icon: Building2 },
    { id: 'saas', label: 'SaaS Solutions', icon: Zap }
  ];

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-cyan-400', bg: 'hover:bg-cyan-500/10' },
    { icon: Twitter, label: 'Twitter', href: '#', color: 'hover:text-blue-400', bg: 'hover:bg-blue-500/10' },
    { icon: Github, label: 'GitHub', href: '#', color: 'hover:text-purple-400', bg: 'hover:bg-purple-500/10' }
  ];

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-100 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div 
        className="fixed w-[500px] h-[500px] pointer-events-none z-0 opacity-30 blur-3xl"
        animate={{
          x: mousePosition.x - 250,
          y: mousePosition.y - 250,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200
        }}
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.4) 0%, rgba(59,130,246,0.3) 40%, transparent 70%)',
        }}
      />

      {/* Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'linear-gradient(rgba(34,211,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.5) 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }} 
        />
      </div>

      {/* Floating Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10">
      

        {/* Hero Section */}
        <section className="px-6 md:px-12 lg:px-16 py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-semibold text-cyan-400">Trusted by 500+ Companies</span>
                </div>

                <div className="space-y-6">
                  <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
                    Let's Start Your
                    <br />
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                      Digital Journey
                    </span>
                  </h2>
                  <p className="text-xl text-slate-400 leading-relaxed max-w-xl">
                    Transform your ideas into reality. Get expert consultation, transparent pricing, and dedicated support throughout your project.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 + 0.5 }}
                      whileHover={{ scale: 1.05 }}
                      className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl backdrop-blur-sm"
                    >
                      <stat.icon className="w-6 h-6 text-cyan-400 mb-2" />
                      <p className="text-2xl font-black text-white">{stat.value}</p>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-4">
                  {[
                    { icon: CheckCircle2, text: '24/7 Support' },
                    { icon: Star, text: '5-Star Rated' },
                    { icon: Shield, text: 'Secure & Private' }
                  ].map((badge, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 + 0.8 }}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-900/80 border border-slate-800 rounded-lg"
                    >
                      <badge.icon className="w-4 h-4 text-cyan-400" />
                      <span className="text-sm font-semibold">{badge.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right - Contact Methods */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {contactMethods.map((method, idx) => (
                  <motion.a
                    key={idx}
                    href={method.link}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group p-6 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${method.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    
                    <div className={`w-12 h-12 ${method.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10`}>
                      <method.icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    
                    <p className="font-black text-xs uppercase tracking-wider text-slate-500 mb-1 relative z-10">
                      {method.label}
                    </p>
                    <p className="font-bold text-sm text-slate-100 mb-2 relative z-10">
                      {method.value}
                    </p>
                    <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors relative z-10">
                      {method.description}
                    </p>
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Form Section */}
        <section className="px-6 md:px-12 lg:px-16 py-20 bg-slate-950/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Form */}
              <motion.div 
                className="lg:col-span-2"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {/* Progress Steps */}
                <div className="mb-12">
                  <div className="flex items-center justify-between mb-8">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center flex-1">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg border-2 transition-all ${
                            currentStep >= step
                              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 border-cyan-500 text-white'
                              : 'bg-slate-900 border-slate-800 text-slate-600'
                          }`}
                        >
                          {step}
                        </motion.div>
                        {step < 3 && (
                          <div className={`flex-1 h-1 mx-4 transition-all ${
                            currentStep > step ? 'bg-gradient-to-r from-cyan-500 to-blue-500' : 'bg-slate-800'
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <h3 className="text-3xl font-black mb-2">
                      {currentStep === 1 && "Your Information"}
                      {currentStep === 2 && "Project Details"}
                      {currentStep === 3 && "Additional Information"}
                    </h3>
                    <p className="text-slate-500">
                      {currentStep === 1 && "Tell us about yourself"}
                      {currentStep === 2 && "Share your project requirements"}
                      {currentStep === 3 && "Help us understand your needs better"}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <AnimatePresence mode="wait">
                    {/* Step 1: Personal Info */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="space-y-6"
                      >
                        <div className="grid md:grid-cols-2 gap-6">
                          {[
                            { name: 'firstName', label: 'First Name', type: 'text', placeholder: 'John' },
                            { name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Doe' }
                          ].map((field) => (
                            <div key={field.name} className="space-y-2">
                              <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                                {field.label} *
                              </label>
                              <motion.input
                                whileFocus={{ scale: 1.01 }}
                                type={field.type}
                                name={field.name}
                                value={formData[field.name as keyof typeof formData] as string}
                                onChange={handleChange}
                                onFocus={() => setFocusedField(field.name)}
                                onBlur={() => setFocusedField(null)}
                                required
                                className={`w-full px-6 py-4 border-2 ${
                                  focusedField === field.name ? 'border-cyan-500 shadow-lg shadow-cyan-500/20' : 'border-slate-800'
                                } bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all placeholder:text-slate-600 rounded-xl backdrop-blur-sm`}
                                placeholder={field.placeholder}
                              />
                            </div>
                          ))}
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all placeholder:text-slate-600 rounded-xl backdrop-blur-sm"
                              placeholder="john@company.com"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all placeholder:text-slate-600 rounded-xl backdrop-blur-sm"
                              placeholder="+91 555 123 4567"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                              Company Name
                            </label>
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all placeholder:text-slate-600 rounded-xl backdrop-blur-sm"
                              placeholder="Your Company"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                              Company Size
                            </label>
                            <select
                              name="companySize"
                              value={formData.companySize}
                              onChange={handleChange}
                              className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all rounded-xl backdrop-blur-sm appearance-none cursor-pointer"
                              style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2322d3ee' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 1rem center',
                                backgroundSize: '1.5em'
                              }}
                            >
                              <option value="" className="bg-slate-900">Select Size</option>
                              <option value="1-10" className="bg-slate-900">1-10 employees</option>
                              <option value="11-50" className="bg-slate-900">11-50 employees</option>
                              <option value="51-200" className="bg-slate-900">51-200 employees</option>
                              <option value="201-500" className="bg-slate-900">201-500 employees</option>
                              <option value="500+" className="bg-slate-900">500+ employees</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2: Project Details */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="space-y-6"
                      >
                        <div className="space-y-2">
                          <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                            What are you interested in? *
                          </label>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {interests.map((interest) => (
                              <motion.button
                                key={interest.id}
                                type="button"
                                onClick={() => toggleInterest(interest.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`p-4 border-2 rounded-xl transition-all ${
                                  formData.interest.includes(interest.id)
                                    ? 'border-cyan-500 bg-cyan-500/10'
                                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                                }`}
                              >
                                <interest.icon className={`w-6 h-6 mx-auto mb-2 ${
                                  formData.interest.includes(interest.id) ? 'text-cyan-400' : 'text-slate-500'
                                }`} />
                                <p className={`text-xs font-bold ${
                                  formData.interest.includes(interest.id) ? 'text-cyan-400' : 'text-slate-400'
                                }`}>
                                  {interest.label}
                                </p>
                              </motion.button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                            Project Subject *
                          </label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all placeholder:text-slate-600 rounded-xl backdrop-blur-sm"
                            placeholder="E.g., Website Redesign, Mobile App Development"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                            Tell us about your project *
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={6}
                            className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium resize-none transition-all placeholder:text-slate-600 rounded-xl backdrop-blur-sm"
                            placeholder="Describe your project goals, requirements, and expectations..."
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                              Budget Range
                            </label>
                            <select
                              name="budget"
                              value={formData.budget}
                              onChange={handleChange}
                              className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all rounded-xl backdrop-blur-sm appearance-none cursor-pointer"
                              style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2322d3ee' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 1rem center',
                                backgroundSize: '1.5em'
                              }}
                            >
                              <option value="" className="bg-slate-900">Select Budget</option>
                              <option value="<5k" className="bg-slate-900">Less than $5,000</option>
                              <option value="5k-10k" className="bg-slate-900">$5,000 - $10,000</option>
                              <option value="10k-25k" className="bg-slate-900">$10,000 - $25,000</option>
                              <option value="25k-50k" className="bg-slate-900">$25,000 - $50,000</option>
                              <option value="50k+" className="bg-slate-900">$50,000+</option>
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                              Timeline
                            </label>
                            <select
                              name="timeline"
                              value={formData.timeline}
                              onChange={handleChange}
                              className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all rounded-xl backdrop-blur-sm appearance-none cursor-pointer"
                              style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2322d3ee' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 1rem center',
                                backgroundSize: '1.5em'
                              }}
                            >
                              <option value="" className="bg-slate-900">Select Timeline</option>
                              <option value="urgent" className="bg-slate-900">ASAP (1-2 weeks)</option>
                              <option value="short" className="bg-slate-900">1-3 months</option>
                              <option value="medium" className="bg-slate-900">3-6 months</option>
                              <option value="long" className="bg-slate-900">6+ months</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Additional Info */}
                    {currentStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="space-y-6"
                      >
                        <div className="space-y-2">
                          <label className="block text-sm font-bold text-slate-400 uppercase tracking-wider">
                            Industry/Sector
                          </label>
                          <select
                            name="industry"
                            value={formData.industry}
                            onChange={handleChange}
                            className="w-full px-6 py-4 border-2 border-slate-800 focus:border-cyan-500 bg-slate-900/50 text-slate-100 focus:outline-none font-medium transition-all rounded-xl backdrop-blur-sm appearance-none cursor-pointer"
                            style={{
                              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2322d3ee' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                              backgroundRepeat: 'no-repeat',
                              backgroundPosition: 'right 1rem center',
                              backgroundSize: '1.5em'
                            }}
                          >
                            <option value="" className="bg-slate-900">Select Industry</option>
                            <option value="tech" className="bg-slate-900">Technology</option>
                            <option value="healthcare" className="bg-slate-900">Healthcare</option>
                            <option value="finance" className="bg-slate-900">Finance</option>
                            <option value="ecommerce" className="bg-slate-900">E-commerce</option>
                            <option value="education" className="bg-slate-900">Education</option>
                            <option value="other" className="bg-slate-900">Other</option>
                          </select>
                        </div>

                        <div className="p-6 bg-cyan-500/10 border-2 border-cyan-500/20 rounded-xl">
                          <div className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                            <div>
                              <h4 className="font-bold text-lg text-cyan-400 mb-2">Review Your Information</h4>
                              <div className="space-y-2 text-sm text-slate-300">
                                <p><span className="font-semibold">Name:</span> {formData.firstName} {formData.lastName}</p>
                                <p><span className="font-semibold">Email:</span> {formData.email}</p>
                                <p><span className="font-semibold">Company:</span> {formData.company || 'Not provided'}</p>
                                <p><span className="font-semibold">Subject:</span> {formData.subject || 'Not provided'}</p>
                                <p><span className="font-semibold">Interests:</span> {formData.interest.length > 0 ? formData.interest.join(', ') : 'Not selected'}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
                          <input
                            type="checkbox"
                            required
                            className="mt-1 w-5 h-5 rounded border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-0"
                          />
                          <p className="text-sm text-slate-400">
                            I agree to the <a href="#" className="text-cyan-400 hover:underline">Terms of Service</a> and <a href="#" className="text-cyan-400 hover:underline">Privacy Policy</a>. I understand that my information will be used to contact me about my inquiry.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between pt-6">
                    {currentStep > 1 && (
                      <motion.button
                        type="button"
                        onClick={prevStep}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 border-2 border-slate-800 hover:border-slate-700 text-slate-300 font-bold rounded-xl transition-all"
                      >
                        Previous
                      </motion.button>
                    )}

                    {currentStep < 3 ? (
                      <motion.button
                        type="button"
                        onClick={nextStep}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="ml-auto px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-cyan-500/50"
                      >
                        Next Step
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        disabled={isLoading || isSubmitted}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="ml-auto px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                      >
                        <AnimatePresence mode="wait">
                          {isLoading ? (
                            <motion.div
                              key="loading"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center gap-3"
                            >
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                              />
                              Submitting...
                            </motion.div>
                          ) : isSubmitted ? (
                            <motion.div
                              key="success"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              className="flex items-center gap-3"
                            >
                              <CheckCircle2 className="w-5 h-5" />
                              Submitted!
                            </motion.div>
                          ) : (
                            <motion.div
                              key="default"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center gap-3"
                            >
                              Submit Inquiry
                              <Send className="w-5 h-5" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    )}
                  </div>
                </form>
              </motion.div>

              {/* Sidebar */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                {/* Office Hours */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm"
                >
                  <Clock className="w-10 h-10 text-cyan-400 mb-4" />
                  <h4 className="font-black text-lg mb-4 uppercase tracking-tight">Office Hours</h4>
                  <div className="space-y-3 text-sm font-medium">
                    {[
                      { day: 'Monday - Friday', time: '9:00 AM - 6:00 PM' },
                      { day: 'Saturday', time: '10:00 AM - 2:00 PM' },
                      { day: 'Sunday', time: 'Closed' }
                    ].map((schedule, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="text-slate-500">{schedule.day}</span>
                        <span className="text-slate-300 font-semibold">{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-800">
                    <p className="text-xs text-slate-500">All times in Indian Standard Time (IST)</p>
                  </div>
                </motion.div>

                {/* Response Time */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div 
                      className="w-3 h-3 bg-green-500 rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <h4 className="font-black text-lg uppercase tracking-tight">We're Online</h4>
                  </div>
                  <p className="text-sm text-slate-400 mb-3">
                    Average response time: 2-4 hours during business hours
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Email', 'Phone', 'Chat'].map((method, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-900/50 border border-slate-800 rounded-full text-xs font-semibold text-cyan-400">
                        {method}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Quick Links */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm"
                >
                  <MessageSquare className="w-10 h-10 text-cyan-400 mb-4" />
                  <h4 className="font-black text-lg mb-4 uppercase tracking-tight">Quick Links</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'View Portfolio', href: '/' },
                      { label: 'Case Studies', href: '/pages/projects' },
                      { label: 'Our Process', href: '#' },
                      { label: 'FAQ', href: '#' }
                    ].map((link, idx) => (
                      <motion.a
                        key={idx}
                        href={link.href}
                        whileHover={{ x: 5 }}
                        className="flex items-center justify-between group py-2 border-b border-slate-800 last:border-b-0"
                      >
                        <span className="text-sm font-semibold text-slate-400 group-hover:text-cyan-400 transition-colors">
                          {link.label}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:scale-125 transition-all" />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>

                {/* Testimonial */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-300 italic mb-4">
                    "Outstanding work! The team delivered beyond expectations. Highly professional and responsive."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white font-black">
                      JD
                    </div>
                    <div>
                      <p className="font-bold text-sm">John Doe</p>
                      <p className="text-xs text-slate-500">CEO, Tech Corp</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="px-6 md:px-12 lg:px-16 py-12 border-t border-slate-800/50 backdrop-blur-xl bg-slate-950/30"
        >
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-sm text-slate-500">
              © 2026 Gourav Banswal. All rights reserved. Built with precision and passion.
            </p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
