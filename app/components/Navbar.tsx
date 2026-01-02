"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  Code2, 
  ChevronDown, 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Briefcase, 
  Mail, 
  Phone, 
  Globe, 
  Shield, 
  Zap 
} from "lucide-react";

const navItems = [
  { 
    label: "Home", 
    href: "/",
    icon: Globe
  },
  { 
    label: "About", 
    href: "/pages/about",
    icon: User
  },
  { 
    label: "Skills", 
    href: "/pages/skills",
    icon: Zap,
    badge: "New"
  },
  { 
    label: "Projects", 
    href: "/pages/projects",
    icon: Briefcase,
    dropdown: [
      { label: "Web Development", href: "/pages/projects/web" },
      { label: "Mobile Apps", href: "/pages/projects/mobile" },
      { label: "UI/UX Design", href: "/pages/projects/design" },
      { label: "Open Source", href: "/pages/projects/opensource" }
    ]
  },
  { 
    label: "Contact", 
    href: "/pages/contact",
    icon: Mail
  }
];

export default function EnterpriseNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearch(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close search with Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowSearch(false);
        setShowNotifications(false);
        setShowUserMenu(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const notifications = [
    { id: 1, text: "New project inquiry received", time: "5m ago", unread: true },
    { id: 2, text: "Portfolio viewed by potential client", time: "1h ago", unread: true },
    { id: 3, text: "Project milestone completed", time: "2h ago", unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-slate-950/95 backdrop-blur-xl shadow-2xl shadow-cyan-500/10 border-b border-slate-800/50"
            : "bg-slate-950/60 backdrop-blur-md border-b border-slate-800/30"
        }`}
      >
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border-b border-slate-800/50">
          <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-10 text-xs">
              <div className="flex items-center gap-4 text-slate-400">
                <a href="tel:+1234567890" className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                  <Phone className="w-3 h-3" />
                  <span className="hidden sm:inline">+91 93704 24437</span>
                </a>
                <a href="mailto:banswalgaurav13@gmail.com" className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                  <Mail className="w-3 h-3" />
                  <span className="hidden sm:inline">banswalgaurav13@gmail.com</span>
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Shield className="w-3 h-3 text-green-400" />
                <span className="hidden sm:inline">Secure Connection</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <motion.a
              href="/"
              className="flex items-center gap-3 group relative z-50"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="relative">
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl blur-xl opacity-20 group-hover:opacity-40 transition-all duration-300"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="relative p-2.5 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 rounded-xl shadow-lg shadow-cyan-500/25">
                  <Code2 className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight">
                  <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Gourav</span>
                  <span className="text-cyan-400">.</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">Full Stack Developer</span>
              </div>
            </motion.a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      setActiveIndex(index);
                      if (item.dropdown) setActiveDropdown(index);
                    }}
                    onMouseLeave={() => {
                      if (item.dropdown) setActiveDropdown(null);
                    }}
                  >
                    <a
                      href={item.href}
                      className="relative px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors rounded-xl flex items-center gap-2 group"
                    >
                      <Icon className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                      <span className="relative z-10">{item.label}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-md">
                          {item.badge}
                        </span>
                      )}
                      {item.dropdown && (
                        <ChevronDown 
                          className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                            activeDropdown === index ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                      {activeIndex === index && (
                        <motion.div 
                          layoutId="activeTab"
                          className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {item.dropdown && activeDropdown === index && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-slate-900/95 backdrop-blur-xl border border-slate-800/50 rounded-xl shadow-2xl shadow-black/50 overflow-hidden"
                        >
                          {item.dropdown.map((subItem, subIndex) => (
                            <motion.a
                              key={subIndex}
                              href={subItem.href}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: subIndex * 0.05 }}
                              className="block px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 transition-all border-b border-slate-800/30 last:border-b-0"
                            >
                              {subItem.label}
                            </motion.a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Search */}
              <div className="relative" ref={searchRef}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowSearch(!showSearch)}
                  className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </motion.button>
                <AnimatePresence>
                  {showSearch && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-80 bg-slate-900/95 backdrop-blur-xl border border-slate-800/50 rounded-xl shadow-2xl p-4"
                    >
                      <input
                        type="text"
                        placeholder="Search projects, skills..."
                        className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                        autoFocus
                      />
                      <p className="text-xs text-slate-500 mt-2">Press ESC to close</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2.5 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all"
                  aria-label="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-slate-950"
                    />
                  )}
                </motion.button>
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-80 bg-slate-900/95 backdrop-blur-xl border border-slate-800/50 rounded-xl shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-slate-800/50 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-white">Notifications</h3>
                        {unreadCount > 0 && (
                          <span className="px-2 py-1 text-xs font-bold bg-red-500 text-white rounded-full">
                            {unreadCount}
                          </span>
                        )}
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.map((notif, index) => (
                          <motion.div
                            key={notif.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={`px-4 py-3 hover:bg-slate-800/30 transition-colors border-b border-slate-800/30 last:border-b-0 cursor-pointer ${
                              notif.unread ? 'bg-cyan-500/5' : ''
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              {notif.unread && (
                                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-1.5 flex-shrink-0" />
                              )}
                              <div className="flex-1">
                                <p className="text-sm text-slate-300">{notif.text}</p>
                                <span className="text-xs text-slate-500 mt-1 block">{notif.time}</span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* User Menu */}
              <div className="relative" ref={userMenuRef}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-2 pl-3 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all"
                >
                  <span className="text-sm font-medium hidden xl:block text-white">Gourav B.</span>
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                </motion.button>
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-56 bg-slate-900/95 backdrop-blur-xl border border-slate-800/50 rounded-xl shadow-2xl overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-slate-800/50">
                        <p className="text-sm font-semibold text-white">Gourav Banswal</p>
                        <p className="text-xs text-slate-500">hello@gourav.dev</p>
                      </div>
                      <a href="/profile" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-slate-800/30 transition-all">
                        <User className="w-4 h-4" />
                        View Profile
                      </a>
                      <a href="/settings" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-slate-800/30 transition-all">
                        <Settings className="w-4 h-4" />
                        Settings
                      </a>
                      <button className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all border-t border-slate-800/50">
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* CTA Button */}
              <motion.a
                href="/pages/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group ml-2"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-300" />
                <div className="relative px-6 py-2.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg flex items-center gap-2">
                  <span>Hire Me</span>
                  <Briefcase className="w-4 h-4" />
                </div>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen(!open)}
              className="lg:hidden relative z-50 p-2.5 text-white hover:bg-slate-800/50 rounded-xl transition-colors"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {open ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm lg:hidden"
                onClick={() => setOpen(false)}
              />

              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-slate-950/98 backdrop-blur-xl border-l border-slate-800/50 lg:hidden overflow-y-auto"
              >
                <div className="flex flex-col h-full p-6 pt-24">
                  {/* Mobile Search */}
                  <div className="mb-6">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input
                        type="text"
                        placeholder="Search..."
                        className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 space-y-2 mb-6">
                    {navItems.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <motion.div 
                          key={item.label}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.08 }}
                        >
                          <a
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 px-4 py-4 text-base font-medium text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-xl transition-all group"
                          >
                            <Icon className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
                            <span className="flex-1">{item.label}</span>
                            {item.badge && (
                              <span className="px-2 py-1 text-xs font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-md">
                                {item.badge}
                              </span>
                            )}
                          </a>
                          {item.dropdown && (
                            <div className="ml-8 mt-2 space-y-1">
                              {item.dropdown.map((subItem, subIndex) => (
                                <a
                                  key={subIndex}
                                  href={subItem.href}
                                  onClick={() => setOpen(false)}
                                  className="block px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800/30 rounded-lg transition-all"
                                >
                                  {subItem.label}
                                </a>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </nav>

                  {/* Mobile CTA */}
                  <motion.a
                    href="/pages/contact"
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group mb-6"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-300" />
                    <div className="relative px-6 py-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-white font-semibold text-center rounded-xl shadow-lg flex items-center justify-center gap-2">
                      <span>Hire Me</span>
                      <Briefcase className="w-5 h-5" />
                    </div>
                  </motion.a>

                  {/* Mobile Footer */}
                  <div className="pt-6 border-t border-slate-800/50">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">Gourav Banswal</p>
                        <p className="text-xs text-slate-500">hello@gourav.dev</p>
                      </div>
                    </div>
                    <p className="text-xs text-center text-slate-500">
                      © {new Date().getFullYear()} Gourav Banswal. All rights reserved.
                    </p>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className="h-[120px]" />
    </>
  );
}
