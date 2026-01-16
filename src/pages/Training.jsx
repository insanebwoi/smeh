import React from 'react';
import { motion } from 'framer-motion';
import {
    Award,
    BookOpen,
    UserPlus,
    Phone,
    Clock,
    GraduationCap,
    CheckCircle,
    ArrowRight,
    Sparkles,
    Users,
    Calendar,
    BadgeCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero_bg.png';

const Training = () => {
    const courseFeatures = [
        { icon: Clock, label: 'Duration', value: '2 Months' },
        { icon: GraduationCap, label: 'Certificate', value: 'Professional' },
        { icon: Users, label: 'Age Group', value: '16+ Years' },
        { icon: Calendar, label: 'Batch', value: 'Ongoing' },
    ];

    const highlights = [
        'Hands-on practical training with real equipment',
        'Learn from experienced optical professionals',
        'Cover all aspects of eyeglass fitting and dispensing',
        'Industry-recognized certification upon completion',
        'Job placement assistance after graduation',
        'Small batch sizes for personalized attention',
    ];

    const curriculum = [
        {
            week: 'Week 1-2',
            title: 'Fundamentals',
            topics: ['Introduction to Optics', 'Anatomy of the Eye', 'Types of Lenses', 'Frame Materials']
        },
        {
            week: 'Week 3-4',
            title: 'Technical Skills',
            topics: ['Lens Measurement', 'Frame Adjustments', 'PD Measurement', 'Lens Verification']
        },
        {
            week: 'Week 5-6',
            title: 'Practical Application',
            topics: ['Fitting Techniques', 'Customer Interaction', 'Troubleshooting', 'Quality Control']
        },
        {
            week: 'Week 7-8',
            title: 'Advanced Skills',
            topics: ['Specialty Lenses', 'Progressive Fitting', 'Business Aspects', 'Final Assessment']
        },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-[#f8fafc]">

            {/* ============================================
          HERO SECTION
      ============================================ */}
            <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-24">
                {/* Background */}
                <div className="absolute inset-0">
                    <img
                        src={heroBg}
                        alt="Training"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0c1829]/80 via-[#0c1829]/60 to-[#f8fafc]" />
                </div>

                {/* Content */}
                <div className="container relative z-10 text-center py-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="badge badge-white mb-6 inline-flex"
                    >
                        <Sparkles size={14} />
                        Career Opportunity
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6"
                    >
                        Training <span className="text-[#4fc3f7]">Programs</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/80 max-w-2xl mx-auto"
                    >
                        Build a rewarding career in the optical industry with our professional training courses.
                    </motion.p>
                </div>

                {/* Decorative Shape */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8fafc] to-transparent" />
            </section>

            {/* ============================================
          MAIN COURSE CARD
      ============================================ */}
            <section className="section pt-10">
                <div className="container max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="relative"
                    >
                        {/* Main Card */}
                        <div className="card overflow-hidden">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-[#0c1829] to-[#1e3a5f] text-white p-8 md:p-10 text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#00a3e0] rounded-full blur-[150px] opacity-20" />
                                <div className="relative z-10">
                                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 text-green-400 text-sm font-medium mb-4">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                        Admission Open
                                    </span>
                                    <h2 className="text-3xl md:text-4xl font-bold font-heading mb-2">
                                        Eyeglass Fitting Course
                                    </h2>
                                    <p className="text-white/70 text-lg">
                                        Professional Optical Fitter Certificate Program
                                    </p>
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-8 md:p-10">
                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                                    {courseFeatures.map((item, idx) => (
                                        <div key={idx} className="text-center p-4 rounded-2xl bg-[#f8fafc] border border-gray-100">
                                            <div className="w-12 h-12 rounded-xl bg-[#00a3e0]/10 flex items-center justify-center mx-auto mb-3">
                                                <item.icon size={22} className="text-[#00a3e0]" />
                                            </div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{item.label}</div>
                                            <div className="font-bold text-[#0c1829]">{item.value}</div>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid lg:grid-cols-2 gap-10">
                                    {/* Left: Description & Highlights */}
                                    <div>
                                        <h3 className="text-xl font-bold font-heading text-[#0c1829] mb-4">
                                            About This Course
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed mb-6">
                                            Join our professional training program to become a skilled optical fitter.
                                            This comprehensive course is designed to provide you with the practical skills
                                            and theoretical knowledge needed to excel in the optical industry. Whether you're
                                            starting a new career or looking to enhance your skills, this program is perfect for you.
                                        </p>

                                        <h4 className="font-bold text-[#0c1829] mb-4">Program Highlights</h4>
                                        <div className="space-y-3">
                                            {highlights.map((item, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: idx * 0.05 }}
                                                    className="flex items-start gap-3"
                                                >
                                                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                                                    <span className="text-gray-700">{item}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Right: Enrollment CTA */}
                                    <div className="bg-gradient-to-br from-[#00a3e0]/5 to-[#4fc3f7]/5 rounded-3xl p-8 border border-[#00a3e0]/10">
                                        <div className="text-center">
                                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#00a3e0]/20">
                                                <GraduationCap size={36} className="text-white" />
                                            </div>

                                            <h4 className="text-2xl font-bold font-heading text-[#0c1829] mb-2">
                                                Ready to Enroll?
                                            </h4>
                                            <p className="text-gray-600 mb-8">
                                                Limited seats available. Contact us now to secure your spot in the upcoming batch.
                                            </p>

                                            <div className="space-y-4">
                                                <a
                                                    href="tel:+919746333511"
                                                    className="btn btn-primary w-full py-4 justify-center"
                                                >
                                                    <Phone size={18} />
                                                    Call: +91 9746 333511
                                                </a>
                                                <Link
                                                    to="/contact"
                                                    className="btn btn-outline w-full py-4 justify-center"
                                                >
                                                    Send Inquiry
                                                    <ArrowRight size={16} />
                                                </Link>
                                            </div>

                                            <div className="mt-6 pt-6 border-t border-gray-200">
                                                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                                                    <BadgeCheck size={16} className="text-green-500" />
                                                    Admission for Boys & Girls (16+ years)
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative */}
                        <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-[#00a3e0]/10 to-[#4fc3f7]/10 rounded-3xl -z-10" />
                    </motion.div>
                </div>
            </section>

            {/* ============================================
          CURRICULUM
      ============================================ */}
            <section className="section bg-white">
                <div className="container max-w-4xl">
                    <div className="text-center mb-16">
                        <span className="badge badge-primary mb-4">
                            What You'll Learn
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829]">
                            Course <span className="text-[#00a3e0]">Curriculum</span>
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {curriculum.map((module, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="card p-6 md:p-8 hover:shadow-lg transition-shadow"
                            >
                                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                                    <div className="px-4 py-2 rounded-full bg-[#00a3e0]/10 text-[#00a3e0] font-bold text-sm w-fit">
                                        {module.week}
                                    </div>
                                    <h3 className="text-xl font-bold font-heading text-[#0c1829]">
                                        {module.title}
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {module.topics.map((topic, tidx) => (
                                        <span
                                            key={tidx}
                                            className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm"
                                        >
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================
          WHY JOIN SECTION
      ============================================ */}
            <section className="section bg-[#0c1829] text-white relative overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00a3e0] rounded-full blur-[200px] opacity-10" />
                </div>

                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <span className="badge badge-white mb-4">
                            Career Benefits
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading">
                            Why Join This Program?
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                icon: Award,
                                title: 'Industry Recognition',
                                desc: 'Receive a professional certificate recognized by optical businesses.'
                            },
                            {
                                icon: BookOpen,
                                title: 'Practical Learning',
                                desc: 'Hands-on training with actual equipment and real-world scenarios.'
                            },
                            {
                                icon: UserPlus,
                                title: 'Job Opportunities',
                                desc: 'High demand for skilled optical fitters in hospitals and optical stores.'
                            },
                            {
                                icon: Users,
                                title: 'Expert Mentors',
                                desc: 'Learn from experienced professionals with years in the industry.'
                            },
                            {
                                icon: BadgeCheck,
                                title: 'Low Investment',
                                desc: 'Affordable fees making quality training accessible to everyone.'
                            },
                            {
                                icon: GraduationCap,
                                title: 'Quick Completion',
                                desc: 'Complete your training in just 2 months and start working.'
                            },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center mb-6">
                                    <item.icon size={26} className="text-white" />
                                </div>
                                <h3 className="text-xl font-bold font-heading mb-3">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================
          CTA SECTION
      ============================================ */}
            <section className="section bg-[#f8fafc]">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-[#00a3e0] to-[#0c1829] rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden"
                    >
                        {/* Decorative */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />

                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
                                Start Your Career Journey Today
                            </h2>
                            <p className="text-lg text-white/80 mb-8">
                                Don't miss this opportunity to learn a valuable skill and build a rewarding career
                                in the optical industry.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <a href="tel:+919746333511" className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-10 py-4 w-full sm:w-auto justify-center">
                                    <Phone size={18} />
                                    Call to Enroll
                                </a>
                                <Link to="/contact" className="btn btn-ghost px-10 py-4 w-full sm:w-auto justify-center">
                                    Contact Us
                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Training;
