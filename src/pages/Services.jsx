import React from 'react';
import { motion } from 'framer-motion';
import {
    Eye,
    Activity,
    UserCheck,
    Glasses,
    ShieldCheck,
    Microscope,
    HeartPulse,
    Stethoscope,
    ArrowRight,
    ArrowUpRight,
    Sparkles,
    CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero_bg.png';

const Services = () => {
    const services = [
        {
            title: 'General Consultation',
            desc: 'Comprehensive eye exams to assess vision anomalies and overall eye health using latest technology. Our experienced ophthalmologists provide thorough evaluations.',
            icon: Eye,
            features: ['Vision Testing', 'Eye Health Assessment', 'Prescription Updates'],
            color: 'from-blue-500 to-cyan-400'
        },
        {
            title: 'Advanced Treatments',
            desc: 'State-of-the-art medical treatments for glaucoma, diabetic retinopathy, macular degeneration, and other complex conditions.',
            icon: Activity,
            features: ['Glaucoma Management', 'Diabetic Eye Care', 'Retinal Treatments'],
            color: 'from-purple-500 to-pink-400'
        },
        {
            title: 'Pediatric Ophthalmology',
            desc: 'Specialized care for children, focusing on early detection of amblyopia, squints, refractive errors, and developmental vision issues.',
            icon: UserCheck,
            features: ['Child Eye Exams', 'Lazy Eye Treatment', 'Squint Correction'],
            color: 'from-orange-500 to-amber-400'
        },
        {
            title: 'Vision Therapy',
            desc: 'Customized rehabilitation programs to improve visual skills, processing abilities, and eye coordination for better reading and learning.',
            icon: Glasses,
            features: ['Visual Training', 'Eye Coordination', 'Learning Enhancement'],
            color: 'from-green-500 to-emerald-400'
        },
        {
            title: 'Surgical Excellence',
            desc: 'Precision surgeries including cataract phacoemulsification, pterygium removal, corneal transplants, and refractive procedures.',
            icon: ShieldCheck,
            features: ['Cataract Surgery', 'LASIK', 'Corneal Surgery'],
            color: 'from-red-500 to-rose-400'
        },
        {
            title: 'Diagnostic Imaging',
            desc: 'High-resolution imaging including OCT, fundus photography, visual field testing, and corneal topography for accurate diagnosis.',
            icon: Microscope,
            features: ['OCT Scanning', 'Fundus Photography', 'Visual Field Tests'],
            color: 'from-indigo-500 to-violet-400'
        },
        {
            title: 'Community Eye Health',
            desc: 'Outreach programs and eye care camps to bring quality eye care services to underserved populations and remote areas.',
            icon: HeartPulse,
            features: ['Eye Camps', 'School Screenings', 'Health Education'],
            color: 'from-teal-500 to-cyan-400'
        },
        {
            title: 'Emergency Care',
            desc: '24/7 emergency support for eye trauma, sudden vision loss, infections, foreign body removal, and urgent eye conditions.',
            icon: Stethoscope,
            features: ['24/7 Availability', 'Trauma Care', 'Urgent Treatments'],
            color: 'from-rose-500 to-pink-400'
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
                        alt="Services"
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
                        Comprehensive Care
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6"
                    >
                        Our <span className="text-[#4fc3f7]">Services</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/80 max-w-2xl mx-auto"
                    >
                        Combining clinical expertise with advanced technology to provide
                        the best eye care possible.
                    </motion.p>
                </div>

                {/* Decorative Shape */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8fafc] to-transparent" />
            </section>

            {/* ============================================
          SERVICES GRID
      ============================================ */}
            <section className="section pt-10">
                <div className="container">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: idx * 0.05 }}
                                className="group"
                            >
                                <div className="card h-full p-8 hover:shadow-xl hover:border-[#00a3e0]/20 transition-all duration-300">
                                    {/* Icon */}
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                        <service.icon size={28} className="text-white" />
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="text-xl font-bold font-heading text-[#0c1829] mb-3 group-hover:text-[#00a3e0] transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {service.desc}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2 mb-6">
                                        {service.features.map((feature, fidx) => (
                                            <div key={fidx} className="flex items-center gap-2 text-sm">
                                                <CheckCircle size={16} className="text-[#00a3e0] shrink-0" />
                                                <span className="text-gray-600">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Link */}
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center gap-2 text-[#00a3e0] font-semibold text-sm group-hover:gap-3 transition-all"
                                    >
                                        Learn More
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================
          WHY CHOOSE OUR SERVICES
      ============================================ */}
            <section className="section bg-white">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="image-rounded h-[400px] md:h-[500px]">
                                <img
                                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
                                    alt="Advanced Equipment"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Floating Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="absolute -bottom-8 -right-8 md:bottom-10 md:-right-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[200px]"
                            >
                                <div className="text-4xl font-bold font-heading text-[#00a3e0] mb-1">99%</div>
                                <div className="text-sm text-gray-600">Treatment Success Rate</div>
                            </motion.div>
                        </motion.div>

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="badge badge-primary mb-6">
                                Why Choose Us
                            </span>

                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829] mb-6">
                                Advanced Technology,{' '}
                                <span className="text-[#00a3e0]">Compassionate Care</span>
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                At SMEH, we combine cutting-edge medical technology with personalized patient care.
                                Our state-of-the-art facilities and experienced team ensure you receive the best possible treatment.
                            </p>

                            <div className="space-y-4 mb-8">
                                {[
                                    'Latest diagnostic and surgical equipment',
                                    'Experienced and certified ophthalmologists',
                                    'Personalized treatment plans for every patient',
                                    'Affordable pricing with no compromise on quality',
                                    'Comfortable and patient-friendly environment',
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="w-6 h-6 rounded-full bg-[#00a3e0]/10 flex items-center justify-center">
                                            <CheckCircle size={14} className="text-[#00a3e0]" />
                                        </div>
                                        <span className="text-gray-700">{item}</span>
                                    </motion.div>
                                ))}
                            </div>

                            <Link to="/contact" className="btn btn-primary px-8 py-4">
                                Book Consultation
                                <ArrowUpRight size={18} />
                            </Link>
                        </motion.div>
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
                        className="bg-[#0c1829] rounded-[2.5rem] p-10 md:p-16 text-center text-white relative overflow-hidden"
                    >
                        {/* Decorative */}
                        <div className="absolute top-0 left-0 w-full h-full">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00a3e0] rounded-full blur-[150px] opacity-20" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4fc3f7] rounded-full blur-[150px] opacity-20" />
                        </div>

                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
                                Need Our Expert Services?
                            </h2>
                            <p className="text-lg text-white/80 mb-8">
                                Contact us today to schedule an appointment or learn more about
                                our comprehensive eye care services.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link to="/contact" className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-10 py-4 w-full sm:w-auto justify-center">
                                    Book Appointment
                                    <ArrowRight size={18} />
                                </Link>
                                <a href="tel:+919746333511" className="btn btn-ghost px-10 py-4 w-full sm:w-auto justify-center">
                                    Call Us Now
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Services;
