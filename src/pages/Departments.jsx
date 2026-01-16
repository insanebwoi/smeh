import React from 'react';
import { motion } from 'framer-motion';
import {
    Eye,
    Baby,
    Glasses,
    Syringe,
    Store,
    ArrowRight,
    ArrowUpRight,
    Sparkles,
    CheckCircle,
    Users,
    Clock,
    Award
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero_bg.png';

const Departments = () => {
    const departments = [
        {
            title: 'General Ophthalmology',
            desc: 'Comprehensive eye care services including routine check-ups, vision testing, prescription glasses, and general eye health assessments.',
            icon: Eye,
            features: ['Routine Eye Exams', 'Vision Correction', 'Eye Health Screening', 'Contact Lens Fitting'],
            img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
            color: 'from-blue-500 to-cyan-400'
        },
        {
            title: 'Pediatric Eye Care',
            desc: 'Specialized eye care for children from infants to teenagers, focusing on early detection and treatment of vision problems.',
            icon: Baby,
            features: ['Child Vision Screening', 'Lazy Eye Treatment', 'Squint Correction', 'School Eye Tests'],
            img: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=600',
            color: 'from-orange-500 to-amber-400'
        },
        {
            title: 'Vision Testing Center',
            desc: 'State-of-the-art diagnostic center equipped with modern technology for accurate vision assessment and eye health evaluation.',
            icon: Glasses,
            features: ['Computerized Eye Testing', 'Visual Field Analysis', 'Color Vision Testing', 'Glaucoma Screening'],
            img: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
            color: 'from-purple-500 to-pink-400'
        },
        {
            title: 'Eye Treatment & Surgery',
            desc: 'Advanced surgical department offering cataract surgery, laser treatments, retinal procedures, and other specialized operations.',
            icon: Syringe,
            features: ['Cataract Surgery', 'Laser Treatment', 'Retinal Surgery', 'Corneal Transplant'],
            img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600',
            color: 'from-red-500 to-rose-400'
        },
        {
            title: 'Optical & Vision Services',
            desc: 'Complete optical services including prescription eyewear, designer frames, contact lenses, and specialized visual aids.',
            icon: Store,
            features: ['Designer Frames', 'Prescription Lenses', 'Contact Lenses', 'Sunglasses'],
            img: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=600',
            color: 'from-green-500 to-emerald-400'
        },
    ];

    const facilities = [
        { icon: Users, label: 'Expert Staff', value: '20+' },
        { icon: Clock, label: 'Operating Hours', value: '9AM-6PM' },
        { icon: Award, label: 'Years Active', value: '14+' },
        { icon: Eye, label: 'Daily Patients', value: '100+' },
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
                        alt="Departments"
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
                        Our Facilities
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6"
                    >
                        Departments & <span className="text-[#4fc3f7]">Facilities</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/80 max-w-2xl mx-auto"
                    >
                        Specialized units designed to provide focused, comprehensive eye care
                        for all your vision needs.
                    </motion.p>
                </div>

                {/* Decorative Shape */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8fafc] to-transparent" />
            </section>

            {/* ============================================
          QUICK STATS
      ============================================ */}
            <section className="py-8 -mt-8 relative z-20">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8"
                    >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {facilities.map((item, idx) => (
                                <div key={idx} className="text-center">
                                    <div className="w-12 h-12 rounded-2xl bg-[#00a3e0]/10 flex items-center justify-center mx-auto mb-3">
                                        <item.icon size={22} className="text-[#00a3e0]" />
                                    </div>
                                    <div className="text-2xl font-bold font-heading text-[#0c1829]">{item.value}</div>
                                    <div className="text-sm text-gray-500">{item.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ============================================
          DEPARTMENTS LIST
      ============================================ */}
            <section className="section pt-10">
                <div className="container">
                    <div className="space-y-8">
                        {departments.map((dept, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: idx * 0.1 }}
                                className={`grid lg:grid-cols-2 gap-8 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Image */}
                                <div className={`${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <div className="image-rounded h-[300px] md:h-[400px] relative group">
                                        <img
                                            src={dept.img}
                                            alt={dept.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1829]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                        {/* Floating Badge */}
                                        <div className={`absolute top-6 left-6 w-14 h-14 rounded-2xl bg-gradient-to-br ${dept.color} flex items-center justify-center shadow-lg`}>
                                            <dept.icon size={26} className="text-white" />
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={`${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                                    <span className="badge badge-primary mb-4">
                                        Department {idx + 1}
                                    </span>

                                    <h2 className="text-2xl md:text-3xl font-bold font-heading text-[#0c1829] mb-4">
                                        {dept.title}
                                    </h2>

                                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                        {dept.desc}
                                    </p>

                                    {/* Features Grid */}
                                    <div className="grid grid-cols-2 gap-3 mb-6">
                                        {dept.features.map((feature, fidx) => (
                                            <div key={fidx} className="flex items-center gap-2">
                                                <CheckCircle size={16} className="text-[#00a3e0] shrink-0" />
                                                <span className="text-gray-700 text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        to="/contact"
                                        className="btn btn-black px-6 py-3"
                                    >
                                        Book Appointment
                                        <ArrowUpRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================
          FACILITIES SHOWCASE
      ============================================ */}
            <section className="section bg-white">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="badge badge-primary mb-4">
                            Our Facilities
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829] mb-4">
                            World-Class <span className="text-[#00a3e0]">Infrastructure</span>
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            We've invested in the best equipment and facilities to ensure you receive
                            the highest quality eye care.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                title: 'Modern Operation Theater',
                                desc: 'State-of-the-art surgical suite with advanced equipment.',
                                img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600'
                            },
                            {
                                title: 'Diagnostic Center',
                                desc: 'Latest diagnostic tools for accurate assessments.',
                                img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600'
                            },
                            {
                                title: 'Patient Lounge',
                                desc: 'Comfortable waiting areas for patients and families.',
                                img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600'
                            },
                        ].map((facility, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group"
                            >
                                <div className="card overflow-hidden h-full">
                                    <div className="h-48 overflow-hidden">
                                        <img
                                            src={facility.img}
                                            alt={facility.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold font-heading text-[#0c1829] mb-2">
                                            {facility.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm">{facility.desc}</p>
                                    </div>
                                </div>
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
                                Visit Our Facility Today
                            </h2>
                            <p className="text-lg text-white/80 mb-8">
                                Experience our world-class facilities and let our expert team
                                take care of your vision needs.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link to="/contact" className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-10 py-4 w-full sm:w-auto justify-center">
                                    Schedule a Visit
                                    <ArrowRight size={18} />
                                </Link>
                                <Link to="/services" className="btn btn-ghost px-10 py-4 w-full sm:w-auto justify-center">
                                    View Services
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Departments;
