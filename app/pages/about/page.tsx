"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  User,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Home,
  Users,
  Heart,
  GraduationCap,
  Briefcase,
  Globe,
  Camera,
  Activity,
  Ruler,
  Weight,
  Droplet,
  Eye,
  Baby,
  Languages,
  FileText,
  Shield,
  Award,
  Download,
  Edit,
  Share2,
  ChevronLeft,
  ChevronRight,
  X,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Github
} from 'lucide-react';

export default function ComprehensiveAboutPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState('overview');

  // Personal Information
  const personalInfo = {
    firstName: "Gourav",
    middleName: "Sanjay",
    lastName: "Banswal",
    fullName: "Gourav Sanjay Banswal",
    nickname: "GB",
    dateOfBirth: "January 13, 2000",
    age: 25,
    gender: "Male",
    maritalStatus: "Single",
    nationality: "Indian",
    religion: "Hindu",
    bloodGroup: "B+",
    languages: ["English", "Hindi", "Marathi"],
  };

  // Physical Information
  const physicalInfo = {
    height: "5'5\" (165 cm)",
    weight: "68 kg (150 lbs)",
    eyeColor: "Brown",
    hairColor: "Black",
    bodyType: "Athletic"
  };

  // Contact Information
  const contactInfo = {
    email: "gourav.banswal@email.com",
    phone: "+91 555 123 4567",
    alternatePhone: "+91 555 765 4321",
    website: "www.gouravbanswal.dev",
    linkedin: "linkedin.com/in/gouravbanswal",
    github: "github.com/gouravbanswal"
  };

  // Address Information
  const addressInfo = {
    current: {
      addressLine1: "Sant ravedas colony satara pariser",
      addressLine2: "Green Valley Society",
      street: "Darga Road",
      city: "Aurangabad",
      state: "Maharashtra",
      country: "India",
      pincode: "431001",
      landmark: "Near City Mall"
    },
    permanent: {
      addressLine1: "House No. 06",
      addressLine2: "Sector 7",
      street: "Main Street",
      city: "Aurangabad",
      state: "Maharashtra",
      country: "India",
      pincode: "431002",
      landmark: "Joyti Pride"
    }
  };

  // Family Information
  const familyInfo = {
    father: {
      name: "Sanjay jaychand Banswal",
      age: 55,
      contact: "+91 9637156431"
    },
    mother: {
      name: "Sulochana jaychand Banswal",
      age: 52,
      occupation: "gove. serverent",
      education: "BE",
      contact: "+91 9527392570"
    },
    siblings: [
      {
        name: "Ashutosh Banswal",
        relation: "Brother",
        age: 25,
        occupation: "Software Engineer",
        education: "B.Tech"
      }
    ],
    spouse: null,
    children: []
  };

  // Education History
  const education = [
    {
      degree: "Bachelor of computer Application",
      field: "Computer Application",
      institution: "D.J. Sanghvi College of Engineering",
      location: "Mumbai, Maharashtra",
      duration: "2020 - 2023",
      grade: "66.20",
      achievements: ["Dean's List", "Best Project Award", "Scholarship Recipient"]
    },
    {
      degree: "Secondary School Certificate (SSC)",
      field: "General",
      institution: "Delhi Public School",
      location: "Aurangabad, Maharashtra",
      duration: "2012 - 2013",
      grade: "54%",
      achievements: ["School Captain", "Best All-Rounder Award"]
    }
  ];

  // Professional Information
  const professionalInfo = {
    currentPosition: "Senior Full-Stack Developer",
    company: "Tech Innovations Pvt. Ltd.",
    experience: "2+ years",
    specialization: ["Web Development", "React.js", "Next.js", "Node.js", "TypeScript", "MongoDB", "HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS", "Material UI"],
    industry: "Software Development",
    workMode: "Hybrid"
  };

  // Photo Gallery - UPDATED WITH REAL PATHS
  const photoGallery = [
    { id: 1, category: "Professional", caption: "Office Event 2024", url: "/images/office-event.jpg" },
    { id: 2, category: "Professional", caption: "Team Meeting", url: "/images/team-meeting.jpg" },
    { id: 3, category: "Family", caption: "Family Gathering", url: "/images/family-gathering.jpg" },
    { id: 4, category: "Family", caption: "With Parents", url: "/DSC_1097.JPG" },
    { id: 5, category: "Travel", caption: "Goa Trip 2023", url: "/images/goa-trip.jpg" },
    { id: 6, category: "Travel", caption: "Himachal Tour", url: "/images/himachal-tour.jpg" },
    { id: 7, category: "Hobbies", caption: "Photography", url: "/images/photography.jpg" },
    { id: 8, category: "Hobbies", caption: "Hiking", url: "/images/hiking.jpg" },
    { id: 9, category: "Events", caption: "Tech Conference", url: "/images/tech-conference.jpg" },
    { id: 10, category: "Events", caption: "Award Ceremony", url: "/images/award-ceremony.jpg" },
    { id: 11, category: "Casual", caption: "Weekend Vibes", url: "/images/weekend-vibes.jpg" },
    { id: 12, category: "Casual", caption: "Coffee Time", url: "/images/coffee-time.jpg" }
  ];

  // Documents
  const documents = [
    { name: "Aadhaar Card", number: "XXXX XXXX 1234", verified: true },
    { name: "PAN Card", number: "ABCDE1234F", verified: true },
    { name: "Passport", number: "M1234567", verified: true },
    { name: "Driver's License", number: "MH20230001234", verified: true },
    { name: "Voter ID", number: "ABC1234567", verified: true }
  ];

  // Social Media
  const socialMedia = [
    { platform: "Facebook", icon: Facebook, handle: "@gouravbanswal", followers: "2.5K" },
    { platform: "Instagram", icon: Instagram, handle: "gouravbanswal_", followers: "239" },
    { platform: "LinkedIn", icon: Linkedin, handle: "Gourav Banswal", followers: "" },
    { platform: "GitHub", icon: Github, handle: "gouravbanswal", followers: "" }
  ];

  const sections = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'personal', label: 'Personal Info', icon: FileText },
    { id: 'address', label: 'Address', icon: Home },
    { id: 'family', label: 'Family', icon: Users },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'professional', label: 'Professional', icon: Briefcase },
    { id: 'gallery', label: 'Photo Gallery', icon: Camera },
    { id: 'documents', label: 'Documents', icon: Shield }
  ];

  const nextImage = () => {
    if (selectedImage !== null && selectedImage < photoGallery.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-100">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'linear-gradient(rgba(34,211,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.5) 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }} 
        />
      </div>

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="px-6 md:px-12 py-8 border-b border-slate-800/50 backdrop-blur-2xl bg-slate-950/30 sticky top-0 z-50"
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center text-2xl font-black text-white">
                GB
              </div>
              <div>
                <h1 className="text-2xl font-black">Complete Profile</h1>
                <p className="text-sm text-slate-500">All about {personalInfo.firstName}</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-all"
              >
                <Edit className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-cyan-500/50 transition-all"
              >
                <Share2 className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </motion.button>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="px-6 md:px-12 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sidebar Navigation */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-1"
              >
                <div className="sticky top-28 space-y-2">
                  {sections.map((section) => (
                    <motion.button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      whileHover={{ x: 5 }}
                      className={`w-full px-6 py-4 rounded-xl font-bold text-left transition-all flex items-center gap-3 ${
                        activeSection === section.id
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30'
                          : 'bg-slate-900/50 border border-slate-800 text-slate-400 hover:border-cyan-500/50'
                      }`}
                    >
                      <section.icon className="w-5 h-5" />
                      {section.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Main Content Area */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-3"
              >
                <AnimatePresence mode="wait">
                  {/* Overview Section */}
                  {activeSection === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      {/* Profile Header Card */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm">
                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                          <div className="w-48 h-48 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center text-8xl font-black text-white flex-shrink-0">
                            GB
                          </div>
                          
                          <div className="flex-1 text-center md:text-left">
                            <h2 className="text-4xl font-black mb-2">{personalInfo.fullName}</h2>
                            <p className="text-xl text-cyan-400 font-semibold mb-4">{professionalInfo.currentPosition}</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                              <div className="p-3 bg-slate-800/50 rounded-lg">
                                <p className="text-xs text-slate-500 mb-1">Age</p>
                                <p className="text-lg font-bold">{personalInfo.age}</p>
                              </div>
                              <div className="p-3 bg-slate-800/50 rounded-lg">
                                <p className="text-xs text-slate-500 mb-1">Experience</p>
                                <p className="text-lg font-bold">{professionalInfo.experience}</p>
                              </div>
                              <div className="p-3 bg-slate-800/50 rounded-lg">
                                <p className="text-xs text-slate-500 mb-1">Location</p>
                                <p className="text-lg font-bold">{addressInfo.current.city}</p>
                              </div>
                              <div className="p-3 bg-slate-800/50 rounded-lg">
                                <p className="text-xs text-slate-500 mb-1">Status</p>
                                <p className="text-lg font-bold text-green-400">Available</p>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                              {socialMedia.slice(0, 5).map((social, idx) => (
                                <motion.a
                                  key={idx}
                                  href="#"
                                  whileHover={{ scale: 1.1, y: -3 }}
                                  className="p-3 bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 rounded-xl transition-all"
                                >
                                  <social.icon className="w-5 h-5 text-slate-400 hover:text-cyan-400 transition-colors" />
                                </motion.a>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
                          <Activity className="w-10 h-10 text-cyan-400 mb-4" />
                          <h3 className="text-2xl font-black mb-2">2+ Years</h3>
                          <p className="text-sm text-slate-500">Professional Experience</p>
                        </div>
                        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
                          <Award className="w-10 h-10 text-cyan-400 mb-4" />
                          <h3 className="text-2xl font-black mb-2">50+</h3>
                          <p className="text-sm text-slate-500">Projects Completed</p>
                        </div>
                        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
                          <Users className="w-10 h-10 text-cyan-400 mb-4" />
                          <h3 className="text-2xl font-black mb-2">25+</h3>
                          <p className="text-sm text-slate-500">Happy Clients</p>
                        </div>
                      </div>

                      {/* Contact Quick View */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6">Contact Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                              <Mail className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Email</p>
                              <p className="font-semibold">{contactInfo.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                              <Phone className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Phone</p>
                              <p className="font-semibold">{contactInfo.phone}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                              <MapPin className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Location</p>
                              <p className="font-semibold">{addressInfo.current.city}, {addressInfo.current.state}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                              <Globe className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div>
                              <p className="text-sm text-slate-500">Website</p>
                              <p className="font-semibold">{contactInfo.website}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Personal Info Section */}
                  {activeSection === 'personal' && (
                    <motion.div
                      key="personal"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <User className="w-7 h-7 text-cyan-400" />
                          Personal Details
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {[
                            { label: "Full Name", value: personalInfo.fullName, icon: User },
                            { label: "Nickname", value: personalInfo.nickname, icon: User },
                            { label: "Date of Birth", value: personalInfo.dateOfBirth, icon: Calendar },
                            { label: "Age", value: `${personalInfo.age} years`, icon: Baby },
                            { label: "Gender", value: personalInfo.gender, icon: User },
                            { label: "Marital Status", value: personalInfo.maritalStatus, icon: Heart },
                            { label: "Nationality", value: personalInfo.nationality, icon: Globe },
                            { label: "Religion", value: personalInfo.religion, icon: FileText },
                            { label: "Blood Group", value: personalInfo.bloodGroup, icon: Droplet }
                          ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                              <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <item.icon className="w-5 h-5 text-cyan-400" />
                              </div>
                              <div>
                                <p className="text-sm text-slate-500">{item.label}</p>
                                <p className="font-bold">{item.value}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Physical Information */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Activity className="w-7 h-7 text-cyan-400" />
                          Physical Information
                        </h3>
                        <div className="grid md:grid-cols-3 gap-6">
                          {[
                            { label: "Height", value: physicalInfo.height, icon: Ruler },
                            { label: "Weight", value: physicalInfo.weight, icon: Weight },
                            { label: "Eye Color", value: physicalInfo.eyeColor, icon: Eye },
                            { label: "Hair Color", value: physicalInfo.hairColor, icon: User },
                            { label: "Body Type", value: physicalInfo.bodyType, icon: Activity }
                          ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                              <div className="w-10 h-10 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <item.icon className="w-5 h-5 text-cyan-400" />
                              </div>
                              <div>
                                <p className="text-sm text-slate-500">{item.label}</p>
                                <p className="font-bold">{item.value}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Languages */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Languages className="w-7 h-7 text-cyan-400" />
                          Languages Known
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          {personalInfo.languages.map((lang, idx) => (
                            <div key={idx} className="px-6 py-3 bg-slate-800/50 border border-slate-700 rounded-xl font-semibold">
                              {lang}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Address Section */}
                  {activeSection === 'address' && (
                    <motion.div
                      key="address"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      {/* Current Address */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Home className="w-7 h-7 text-cyan-400" />
                          Current Address
                        </h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <p className="text-sm text-slate-500 mb-1">Street Address</p>
                            <p className="font-semibold">{addressInfo.current.addressLine1}</p>
                            <p className="font-semibold">{addressInfo.current.addressLine2}</p>
                            <p className="font-semibold">{addressInfo.current.street}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">City</p>
                              <p className="font-semibold">{addressInfo.current.city}</p>
                            </div>
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">State</p>
                              <p className="font-semibold">{addressInfo.current.state}</p>
                            </div>
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">PIN Code</p>
                              <p className="font-semibold">{addressInfo.current.pincode}</p>
                            </div>
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">Country</p>
                              <p className="font-semibold">{addressInfo.current.country}</p>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <p className="text-sm text-slate-500 mb-1">Landmark</p>
                            <p className="font-semibold">{addressInfo.current.landmark}</p>
                          </div>
                        </div>
                      </div>

                      {/* Permanent Address */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <MapPin className="w-7 h-7 text-cyan-400" />
                          Permanent Address
                        </h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <p className="text-sm text-slate-500 mb-1">Street Address</p>
                            <p className="font-semibold">{addressInfo.permanent.addressLine1}</p>
                            <p className="font-semibold">{addressInfo.permanent.addressLine2}</p>
                            <p className="font-semibold">{addressInfo.permanent.street}</p>
                          </div>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">City</p>
                              <p className="font-semibold">{addressInfo.permanent.city}</p>
                            </div>
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">State</p>
                              <p className="font-semibold">{addressInfo.permanent.state}</p>
                            </div>
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">PIN Code</p>
                              <p className="font-semibold">{addressInfo.permanent.pincode}</p>
                            </div>
                            <div className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">Country</p>
                              <p className="font-semibold">{addressInfo.permanent.country}</p>
                            </div>
                          </div>
                          <div className="p-4 bg-slate-800/50 rounded-xl">
                            <p className="text-sm text-slate-500 mb-1">Landmark</p>
                            <p className="font-semibold">{addressInfo.permanent.landmark}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Family Section */}
                  {activeSection === 'family' && (
                    <motion.div
                      key="family"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      {/* Father */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <User className="w-7 h-7 text-cyan-400" />
                          Father's Information
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {[
                            { label: "Name", value: familyInfo.father.name },
                            { label: "Age", value: `${familyInfo.father.age} years` },
                            { label: "Contact", value: familyInfo.father.contact, span: 2 }
                          ].map((item, idx) => (
                            <div key={idx} className={`p-4 bg-slate-800/50 rounded-xl ${item.span ? 'md:col-span-2' : ''}`}>
                              <p className="text-sm text-slate-500 mb-1">{item.label}</p>
                              <p className="font-bold">{item.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Mother */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Heart className="w-7 h-7 text-cyan-400" />
                          Mother's Information
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {[
                            { label: "Name", value: familyInfo.mother.name },
                            { label: "Age", value: `${familyInfo.mother.age} years` },
                            { label: "Occupation", value: familyInfo.mother.occupation },
                            { label: "Education", value: familyInfo.mother.education },
                            { label: "Contact", value: familyInfo.mother.contact, span: 2 }
                          ].map((item, idx) => (
                            <div key={idx} className={`p-4 bg-slate-800/50 rounded-xl ${item.span ? 'md:col-span-2' : ''}`}>
                              <p className="text-sm text-slate-500 mb-1">{item.label}</p>
                              <p className="font-bold">{item.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Siblings */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Users className="w-7 h-7 text-cyan-400" />
                          Siblings Information
                        </h3>
                        {familyInfo.siblings.map((sibling, idx) => (
                          <div key={idx} className="mb-4 last:mb-0">
                            <div className="grid md:grid-cols-2 gap-6">
                              {[
                                { label: "Name", value: sibling.name },
                                { label: "Relation", value: sibling.relation },
                                { label: "Age", value: `${sibling.age} years` },
                                { label: "Occupation", value: sibling.occupation },
                                { label: "Education", value: sibling.education, span: 2 }
                              ].map((item, i) => (
                                <div key={i} className={`p-4 bg-slate-800/50 rounded-xl ${item.span ? 'md:col-span-2' : ''}`}>
                                  <p className="text-sm text-slate-500 mb-1">{item.label}</p>
                                  <p className="font-bold">{item.value}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Education Section */}
                  {activeSection === 'education' && (
                    <motion.div
                      key="education"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
                        <GraduationCap className="w-8 h-8 text-cyan-400" />
                        Educational Qualifications
                      </h2>
                      {education.map((edu, idx) => (
                        <div key={idx} className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-black text-cyan-400 mb-1">{edu.degree}</h3>
                              <p className="text-lg font-bold text-slate-300">{edu.field}</p>
                              <p className="text-slate-400">{edu.institution}</p>
                              <p className="text-sm text-slate-500 flex items-center gap-2 mt-2">
                                <MapPin className="w-4 h-4" />
                                {edu.location}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-semibold text-slate-400">{edu.duration}</p>
                              <p className="text-lg font-black text-green-400 mt-2">{edu.grade}</p>
                            </div>
                          </div>
                          
                          {edu.achievements.length > 0 && (
                            <div className="mt-6 pt-6 border-t border-slate-800">
                              <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Achievements</p>
                              <div className="flex flex-wrap gap-2">
                                {edu.achievements.map((achievement, i) => (
                                  <div key={i} className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-sm font-semibold text-cyan-400">
                                    {achievement}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {/* Professional Section */}
                  {activeSection === 'professional' && (
                    <motion.div
                      key="professional"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Briefcase className="w-7 h-7 text-cyan-400" />
                          Professional Information
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {[
                            { label: "Current Position", value: professionalInfo.currentPosition },
                            { label: "Company", value: professionalInfo.company },
                            { label: "Experience", value: professionalInfo.experience },
                            { label: "Industry", value: professionalInfo.industry },
                            { label: "Work Mode", value: professionalInfo.workMode }
                          ].map((item, idx) => (
                            <div key={idx} className="p-4 bg-slate-800/50 rounded-xl">
                              <p className="text-sm text-slate-500 mb-1">{item.label}</p>
                              <p className="font-bold">{item.value}</p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-6 pt-6 border-t border-slate-800">
                          <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Specialization</p>
                          <div className="flex flex-wrap gap-3">
                            {professionalInfo.specialization.map((skill, idx) => (
                              <div key={idx} className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg font-semibold text-cyan-400">
                                {skill}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Photo Gallery Section - UPDATED */}
                  {activeSection === 'gallery' && (
                    <motion.div
                      key="gallery"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Camera className="w-7 h-7 text-cyan-400" />
                          Photo Gallery
                        </h3>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {photoGallery.map((photo, idx) => (
                            <motion.div
                              key={photo.id}
                              initial={{ opacity: 0, scale: 1 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: idx * 0.05 }}
                              whileHover={{ scale: 1.05 }}
                              onClick={() => setSelectedImage(idx)}
                              className="relative aspect-square bg-slate-800 rounded-xl overflow-hidden cursor-pointer group"
                            >
                              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                                  <p className="text-sm font-bold">View</p>
                                </div>
                              </div>
                              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent z-10">
                                <p className="text-xs font-semibold text-white">{photo.caption}</p>
                                <p className="text-xs text-slate-400">{photo.category}</p>
                              </div>
                              
                              {/* ACTUAL IMAGE DISPLAY */}
                              <img 
                                src={photo.url} 
                                alt={photo.caption}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  // Fallback if image fails to load
                                  const target = e.target as HTMLImageElement;
                                  target.style.display = 'none';
                                  const parent = target.parentElement;
                                  if (parent) {
                                    parent.classList.add('bg-gradient-to-br', 'from-slate-700', 'to-slate-800', 'flex', 'items-center', 'justify-center');
                                    const icon = document.createElement('div');
                                    icon.innerHTML = '<svg class="w-12 h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>';
                                    parent.appendChild(icon);
                                  }
                                }}
                              />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Documents Section */}
                  {activeSection === 'documents' && (
                    <motion.div
                      key="documents"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-6"
                    >
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Shield className="w-7 h-7 text-cyan-400" />
                          Identity Documents
                        </h3>
                        <div className="space-y-4">
                          {documents.map((doc, idx) => (
                            <div key={idx} className="flex items-center justify-between p-6 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-all">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                                  <FileText className="w-6 h-6 text-cyan-400" />
                                </div>
                                <div>
                                  <p className="font-bold text-lg">{doc.name}</p>
                                  <p className="text-sm text-slate-500">{doc.number}</p>
                                </div>
                              </div>
                              {doc.verified && (
                                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg">
                                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                                  <span className="text-sm font-semibold text-green-400">Verified</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Social Media */}
                      <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-2xl">
                        <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                          <Globe className="w-7 h-7 text-cyan-400" />
                          Social Media Profiles
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          {socialMedia.map((social, idx) => (
                            <motion.a
                              key={idx}
                              href="#"
                              whileHover={{ scale: 1.02, x: 5 }}
                              className="flex items-center justify-between p-6 bg-slate-800/50 rounded-xl hover:bg-slate-800 hover:border-cyan-500/50 border border-transparent transition-all"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                                  <social.icon className="w-6 h-6 text-cyan-400" />
                                </div>
                                <div>
                                  <p className="font-bold">{social.platform}</p>
                                  <p className="text-sm text-slate-500">{social.handle}</p>
                                </div>
                              </div>
                              {social.followers && (
                                <div className="text-right">
                                  <p className="text-lg font-black text-cyan-400">{social.followers}</p>
                                  <p className="text-xs text-slate-500">Followers</p>
                                </div>
                              )}
                            </motion.a>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Lightbox - UPDATED */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative w-full max-w-5xl px-4">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="relative bg-slate-900 rounded-2xl overflow-hidden"
              >
                {/* ACTUAL IMAGE IN LIGHTBOX */}
                <div className="aspect-video bg-slate-800 relative">
                  <img 
                    src={photoGallery[selectedImage].url}
                    alt={photoGallery[selectedImage].caption}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      // Fallback placeholder
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.classList.add('flex', 'items-center', 'justify-center');
                        const icon = document.createElement('div');
                        icon.innerHTML = '<svg class="w-24 h-24 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>';
                        parent.appendChild(icon);
                      }
                    }}
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-black mb-2">{photoGallery[selectedImage].caption}</h3>
                  <p className="text-slate-400">{photoGallery[selectedImage].category}</p>
                </div>

                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-800/80 hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                {selectedImage > 0 && (
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                )}

                {selectedImage < photoGallery.length - 1 && (
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
