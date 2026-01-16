import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    ArrowRight,
    ArrowUpRight,
    Star,
    Play,
    Eye,
    Shield,
    Activity,
    Users,
    Phone,
    ChevronRight,
    Sparkles,
    HeartPulse
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero_bg.png';

const Home = () => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll();

    const y = useTransform(scrollYProgress, [0, 0.3], ['0%', '30%']);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollerRef = useRef(null);

    const services = [
        {
            title: 'General Consultation',
            desc: 'Comprehensive eye exams using advanced diagnostic technology.',
            icon: Eye,
            img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
            tag: 'Diagnosis'
        },
        {
            title: 'Advanced Surgery',
            desc: 'State-of-the-art surgical procedures for all eye conditions.',
            icon: Activity,
            img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800',
            tag: 'Surgery'
        },
        {
            title: 'Vision Therapy',
            desc: 'Personalized programs to improve visual skills and processing.',
            icon: Shield,
            img: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800',
            tag: 'Therapy'
        },
        {
            title: 'Pediatric Care',
            desc: 'Specialized care for children with early detection focus.',
            icon: HeartPulse,
            img: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=800',
            tag: 'Care'
        },
    ];

    const stats = [
        { value: '25K+', label: 'Happy Patients' },
        { value: '14+', label: 'Years Experience' },
        { value: '4.9', label: 'Patient Rating', icon: Star },
        { value: '24/7', label: 'Emergency Care' },
    ];

    return (
        <div className="flex flex-col bg-[#f8fafc] overflow-x-hidden w-full">

            {/* ============================================
          HERO SECTION - Full Screen with Rounded Container
      ============================================ */}
            <section ref={heroRef} className="relative min-h-[100svh] bg-[#f8fafc] p-3 sm:p-[10px]">
                {/* Rounded Container for Hero Background */}
                <div className="relative w-full h-[calc(100svh-24px)] sm:h-[calc(100vh-20px)] rounded-[16px] sm:rounded-[24px] overflow-hidden">
                    {/* Background with Parallax */}
                    <motion.div
                        style={{ y }}
                        className="absolute inset-0"
                    >
                        <img
                            src={heroBg}
                            alt="Shanthi Mission Eye Hospital"
                            className="w-full h-full object-cover scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0c1829]/70 via-[#0c1829]/40 to-[#0c1829]/80" />
                    </motion.div>

                    {/* Floating Shapes - Decorative */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-1/4 -left-10 sm:-left-20 w-48 sm:w-96 h-48 sm:h-96 bg-[#00a3e0] rounded-full blur-[100px] sm:blur-[150px] opacity-20 animate-float" />
                        <div className="absolute bottom-1/4 -right-10 sm:-right-20 w-48 sm:w-96 h-48 sm:h-96 bg-[#4fc3f7] rounded-full blur-[100px] sm:blur-[150px] opacity-20 animate-float" style={{ animationDelay: '2s' }} />
                    </div>



                    {/* Hero Content */}
                    <motion.div
                        style={{ opacity }}
                        className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20"
                    >
                        <div className="text-center max-w-5xl mx-auto w-full">
                            {/* Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="inline-flex items-center gap-1.5 sm:gap-2 badge-white mb-4 sm:mb-8 text-[10px] sm:text-xs"
                            >
                                <Sparkles size={12} className="sm:w-[14px] sm:h-[14px]" />
                                <span>Trusted Eye Care Since 2010</span>
                            </motion.div>

                            {/* Main Heading */}
                            <motion.h1
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold text-white leading-[1.1] sm:leading-[1.05] mb-4 sm:mb-8 tracking-tight px-2 sm:px-0"
                            >
                                Your Vision,{' '}
                                <br className="sm:hidden" />
                                <span className="relative inline-block">
                                    <span className="relative z-10">Our Mission</span>
                                    <svg className="absolute -bottom-1 sm:-bottom-2 left-0 w-full h-2 sm:h-3 text-[#00a3e0] opacity-60" viewBox="0 0 200 12" fill="none">
                                        <path d="M2 10C50 2 150 2 198 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                                    </svg>
                                </span>
                            </motion.h1>

                            {/* Subtitle */}
                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="text-sm sm:text-base md:text-lg lg:text-xl text-white/80 max-w-xl sm:max-w-2xl mx-auto mb-6 sm:mb-10 md:mb-12 leading-relaxed font-light px-2 sm:px-4 md:px-0"
                            >
                                Experience world-class eye care at Shanthi Mission Eye Hospital.
                                <span className="hidden sm:inline"> Advanced treatments, compassionate doctors, and a commitment to restoring your vision.</span>
                            </motion.p>

                            {/* CTA Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full px-2 sm:px-0"
                            >
                                <Link
                                    to="/contact"
                                    className="btn btn-primary px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base w-full sm:w-auto max-w-xs sm:max-w-none"
                                >
                                    Book Appointment
                                    <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                                </Link>
                                <Link
                                    to="/services"
                                    className="btn btn-ghost px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base w-full sm:w-auto max-w-xs sm:max-w-none"
                                >
                                    <Play size={16} className="fill-current sm:w-[18px] sm:h-[18px]" />
                                    Explore Services
                                </Link>
                            </motion.div>
                        </div>

                        {/* Scroll Indicator */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="absolute bottom-4 sm:bottom-10 left-1/2 -translate-x-1/2"
                        >
                            <div className="w-6 sm:w-7 h-9 sm:h-11 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5 sm:p-2">
                                <motion.div
                                    animate={{ y: [0, 10, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="w-1 sm:w-1.5 h-2.5 sm:h-3 bg-white rounded-full"
                                />
                            </div>
                        </motion.div>
                    </motion.div>


                </div>
            </section>

            {/* ============================================
          STATS SECTION - Quick Trust Builders
      ============================================ */}
            <section className="py-8 md:py-12 bg-white border-b border-gray-100">
                <div className="container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-center"
                            >
                                <div className="flex items-center justify-center gap-2">
                                    {stat.icon && <stat.icon size={24} className="text-yellow-400 fill-yellow-400" />}
                                    <span className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829]">
                                        {stat.value}
                                    </span>
                                </div>
                                <span className="text-gray-500 text-sm mt-1 block">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================
          ABOUT PREVIEW SECTION
      ============================================ */}
            <section className="section bg-[#f8fafc] overflow-hidden">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                        {/* Left: Image Grid */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div className="image-rounded h-48 md:h-64">
                                        <img
                                            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600"
                                            alt="Hospital"
                                        />
                                    </div>
                                    <div className="image-rounded h-32 md:h-40">
                                        <img
                                            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600"
                                            alt="Equipment"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4 pt-8">
                                    <div className="image-rounded h-32 md:h-40">
                                        <img
                                            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600"
                                            alt="Surgery"
                                        />
                                    </div>
                                    <div className="image-rounded h-48 md:h-64">
                                        <img
                                            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600"
                                            alt="Doctor"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Experience Badge */}
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="absolute -bottom-6 -right-6 md:bottom-auto md:-right-10 md:top-1/2 md:-translate-y-1/2 bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] text-white p-6 rounded-3xl shadow-2xl shadow-[#00a3e0]/30"
                            >
                                <span className="text-4xl font-bold font-heading block">14+</span>
                                <span className="text-sm opacity-90">Years of<br />Excellence</span>
                            </motion.div>
                        </motion.div>

                        {/* Right: Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="badge badge-primary mb-6">
                                About Us <ArrowRight size={12} />
                            </span>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading leading-tight mb-6 text-[#0c1829]">
                                A Legacy of Compassion,{' '}
                                <span className="text-[#00a3e0]">A Future of Vision</span>
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                Shanthi Mission Eye Hospital has been a beacon of hope for patients seeking
                                world-class eye care. Founded with a mission to eliminate preventable blindness,
                                we combine cutting-edge technology with compassionate care.
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {[
                                    { icon: Users, label: 'Expert Doctors' },
                                    { icon: Shield, label: 'Advanced Technology' },
                                    { icon: Activity, label: '24/7 Emergency' },
                                    { icon: HeartPulse, label: 'Compassionate Care' },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                                        <div className="icon-box icon-box-primary">
                                            <item.icon size={20} />
                                        </div>
                                        <span className="font-semibold text-[#0c1829] text-sm">{item.label}</span>
                                    </div>
                                ))}
                            </div>

                            <Link to="/about" className="btn btn-black px-8 py-4">
                                Learn More About Us
                                <ArrowRight size={18} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ============================================
          SERVICES SECTION
      ============================================ */}
            <section className="section bg-white">
                <div className="container">
                    {/* Section Header */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-14">
                        <div className="max-w-2xl">
                            <span className="badge badge-primary mb-4">
                                Our Services <ArrowRight size={12} />
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading leading-tight text-[#0c1829]">
                                Comprehensive Eye Care{' '}
                                <span className="text-[#00a3e0]">Services</span>
                            </h2>
                        </div>
                        <Link to="/services" className="btn btn-outline hidden md:inline-flex">
                            View All Services
                            <ArrowRight size={16} />
                        </Link>
                    </div>

                    {/* Services Scroll */}
                    <div
                        ref={scrollerRef}
                        className="scroller -mx-4 px-4 md:-mx-0 md:px-0"
                    >
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: idx * 0.1 }}
                                className="w-[300px] sm:w-[340px] flex-shrink-0 group cursor-pointer"
                            >
                                <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl shadow-black/10">
                                    {/* Background Image */}
                                    <img
                                        src={service.img}
                                        alt={service.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Enhanced Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c1829] via-[#0c1829]/60 to-[#0c1829]/20" />

                                    {/* Accent Glow on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#00a3e0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    {/* Tag - Enhanced */}
                                    <div className="absolute top-5 left-5 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-xs font-semibold text-[#0c1829] shadow-lg">
                                        {service.tag}
                                    </div>

                                    {/* Icon Button - Enhanced */}
                                    <div className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-[#00a3e0] group-hover:border-[#00a3e0] group-hover:scale-110 transition-all duration-300 shadow-lg">
                                        <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-300" />
                                    </div>

                                    {/* Content - Glass Card Style */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        {/* Glass Background */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent backdrop-blur-[2px] rounded-t-2xl" />

                                        <div className="relative z-10">
                                            {/* Icon Badge */}
                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center mb-4 shadow-lg shadow-[#00a3e0]/30 group-hover:scale-110 transition-transform duration-300">
                                                <service.icon size={22} className="text-white" />
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-xl font-bold font-heading text-white mb-2 group-hover:text-[#4fc3f7] transition-colors duration-300">
                                                {service.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-white/80 text-sm leading-relaxed line-clamp-2">
                                                {service.desc}
                                            </p>

                                            {/* Learn More Link */}
                                            <div className="mt-4 flex items-center gap-2 text-[#4fc3f7] text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                                <span>Learn More</span>
                                                <ArrowRight size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile CTA */}
                    <div className="mt-8 md:hidden">
                        <Link to="/services" className="btn btn-primary w-full py-4 justify-center">
                            View All Services
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============================================
          WHY CHOOSE US - Feature Cards
      ============================================ */}
            <section className="section bg-[#0c1829] text-white relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-[#00a3e0] rounded-full blur-[200px] opacity-10" />
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4fc3f7] rounded-full blur-[200px] opacity-10" />
                </div>

                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <span className="badge badge-white mb-4">
                            Why Choose Us
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading leading-tight">
                            Experience the{' '}
                            <span className="bg-gradient-to-r from-[#00a3e0] to-[#4fc3f7] text-transparent bg-clip-text">
                                SMEH Difference
                            </span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                icon: Users,
                                title: 'Expert Medical Team',
                                desc: 'Our team of highly qualified ophthalmologists brings decades of combined experience.'
                            },
                            {
                                icon: Activity,
                                title: 'Advanced Technology',
                                desc: 'Equipped with the latest diagnostic and surgical equipment for precise treatments.'
                            },
                            {
                                icon: HeartPulse,
                                title: 'Compassionate Care',
                                desc: 'We believe in treating patients with empathy, dignity, and personalized attention.'
                            },
                            {
                                icon: Shield,
                                title: 'Affordable Treatment',
                                desc: 'Quality eye care accessible to everyone regardless of economic background.'
                            },
                            {
                                icon: Eye,
                                title: 'Comprehensive Services',
                                desc: 'From routine check-ups to complex surgeries, all under one roof.'
                            },
                            {
                                icon: Star,
                                title: 'Proven Track Record',
                                desc: 'Over 50,000 successful treatments and thousands of satisfied patients.'
                            },
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <feature.icon size={24} className="text-white" />
                                </div>
                                <h3 className="text-xl font-bold font-heading mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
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
                        className="relative bg-gradient-to-br from-[#00a3e0] to-[#0c1829] rounded-[2.5rem] p-10 md:p-16 overflow-hidden text-white text-center"
                    >
                        {/* Decorative Circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-6">
                                Ready to See the World Clearly?
                            </h2>
                            <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
                                Don't let vision problems hold you back. Schedule your comprehensive eye exam today
                                and take the first step towards better vision.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link to="/contact" className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-10 py-4 text-base w-full sm:w-auto">
                                    Book Appointment
                                    <ChevronRight size={18} />
                                </Link>
                                <a href="tel:+919746333511" className="btn btn-ghost px-10 py-4 text-base w-full sm:w-auto">
                                    <Phone size={18} />
                                    Call +91 9746 333511
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ============================================
          LARGE BRAND TEXT
      ============================================ */}
            <section className="py-16 bg-white overflow-hidden">
                <div className="container">
                    <h2 className="text-[10vw] md:text-[8vw] font-heading font-bold text-[#0c1829]/5 leading-none tracking-tighter text-center select-none whitespace-nowrap">
                        SMEH HOSPITAL
                    </h2>
                </div>
            </section>
        </div>
    );
};

export default Home;
