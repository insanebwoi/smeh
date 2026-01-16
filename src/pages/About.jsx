import React from 'react';
import { motion } from 'framer-motion';
import {
    Award,
    Users,
    Clock,
    CheckCircle,
    ArrowRight,
    Star,
    Heart,
    Target,
    Eye,
    Shield,
    Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero_bg.png';

const About = () => {
    const doctors = [
        {
            name: 'Dr. Ajmal Muhammed',
            qual: 'MBBS, DO, FICO (I) UK',
            specialty: 'Chief Ophthalmologist',
            img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400'
        },
        {
            name: 'Dr. Anwar Hussain',
            qual: 'MS, DO',
            specialty: 'Senior Consultant',
            img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400'
        },
        {
            name: 'Dr. George Philip',
            qual: 'MS, DO',
            specialty: 'Retina Specialist',
            img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400'
        },
        {
            name: 'Dr. Riyas Muhammed',
            qual: 'DOMS',
            specialty: 'Pediatric Eye Care',
            img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400'
        },
    ];

    const timeline = [
        { year: '2010', title: 'Foundation', desc: 'SMEH was established with a vision to provide accessible eye care.' },
        { year: '2014', title: 'Expansion', desc: 'Introduced advanced surgical facilities and expanded our team.' },
        { year: '2018', title: 'Technology Upgrade', desc: 'Acquired state-of-the-art diagnostic equipment.' },
        { year: '2023', title: 'Milestone', desc: 'Served over 50,000 patients with a 98% satisfaction rate.' },
    ];

    const values = [
        { icon: Heart, title: 'Compassion', desc: 'Treating every patient with empathy and care.' },
        { icon: Target, title: 'Excellence', desc: 'Striving for the highest standards in eye care.' },
        { icon: Shield, title: 'Integrity', desc: 'Honest and transparent in all our practices.' },
        { icon: Eye, title: 'Innovation', desc: 'Embracing latest technology and techniques.' },
    ];

    return (
        <div className="flex flex-col bg-[#f8fafc] min-h-screen">

            {/* ============================================
          HERO SECTION
      ============================================ */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-24">
                {/* Background */}
                <div className="absolute inset-0">
                    <img
                        src={heroBg}
                        alt="SMEH Hospital"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0c1829]/80 via-[#0c1829]/60 to-[#f8fafc]" />
                </div>

                {/* Content */}
                <div className="container relative z-10 text-center py-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="badge badge-white mb-6 inline-flex"
                    >
                        <Sparkles size={14} />
                        Since 2010
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-bold font-heading text-white mb-6"
                    >
                        About <span className="text-[#4fc3f7]">SMEH</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-white/80 max-w-2xl mx-auto"
                    >
                        A legacy of compassion, a future of vision. Dedicated to providing
                        world-class eye care to everyone.
                    </motion.p>
                </div>

                {/* Decorative Shape */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8fafc] to-transparent" />
            </section>

            {/* ============================================
          ABOUT CONTENT
      ============================================ */}
            <section className="section pt-10">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Left: Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <span className="badge badge-primary">
                                Our Story <ArrowRight size={12} />
                            </span>

                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829]">
                                Dedicated to Your{' '}
                                <span className="text-[#00a3e0]">Vision</span>
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed">
                                Shanthi Mission Eye Hospital has been a beacon of hope for patients seeking world-class eye care.
                                Founded with a mission to eliminate preventable blindness, we have grown into a premier institution
                                equipped with the latest medical technology and staffed by dedicated professionals.
                            </p>

                            <p className="text-gray-600 text-lg leading-relaxed">
                                Our hospital is not just about treating eyes; it's about caring for people. We believe in
                                providing high-quality, affordable, and accessible eye care for everyone, regardless of their background.
                            </p>

                            {/* Feature Pills */}
                            <div className="grid sm:grid-cols-2 gap-4 pt-4">
                                {[
                                    { icon: Users, label: 'Expert Doctors' },
                                    { icon: Award, label: 'Award Winning' },
                                    { icon: Clock, label: '24/7 Emergency' },
                                    { icon: CheckCircle, label: 'Modern Technology' },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-[#00a3e0]/20 transition-all"
                                    >
                                        <div className="icon-box icon-box-primary">
                                            <item.icon size={20} />
                                        </div>
                                        <span className="font-semibold text-[#0c1829]">{item.label}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right: Stats Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            {/* Main Card */}
                            <div className="glass-card p-8 md:p-10 relative z-10">
                                <h3 className="text-2xl font-bold font-heading mb-8 text-[#0c1829]">
                                    Hospital Highlights
                                </h3>

                                <div className="space-y-6">
                                    {[
                                        { label: 'Happy Patients', value: '50,000+', color: 'from-[#00a3e0] to-[#4fc3f7]' },
                                        { label: 'Years of Experience', value: '14+', color: 'from-[#8b5cf6] to-[#a78bfa]' },
                                        { label: 'Successful Surgeries', value: '10,000+', color: 'from-[#f59e0b] to-[#fbbf24]' },
                                        { label: 'Patient Satisfaction', value: '98%', color: 'from-[#10b981] to-[#34d399]' },
                                    ].map((stat, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="flex items-center justify-between pb-6 border-b border-gray-100 last:border-0 last:pb-0"
                                        >
                                            <span className="text-gray-600">{stat.label}</span>
                                            <span className={`text-2xl font-bold font-heading bg-gradient-to-r ${stat.color} text-transparent bg-clip-text`}>
                                                {stat.value}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative Background */}
                            <div className="absolute top-4 right-4 w-full h-full bg-gradient-to-br from-[#00a3e0]/10 to-[#4fc3f7]/10 rounded-3xl -z-10" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ============================================
          OUR VALUES
      ============================================ */}
            <section className="section bg-white">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="badge badge-primary mb-4">
                            Our Values
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829]">
                            What Drives Us Every Day
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group p-8 rounded-3xl bg-[#f8fafc] border border-gray-100 text-center hover:bg-white hover:shadow-xl hover:border-[#00a3e0]/20 transition-all duration-300"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-[#00a3e0]/20">
                                    <value.icon size={28} className="text-white" />
                                </div>
                                <h3 className="text-xl font-bold font-heading text-[#0c1829] mb-3">{value.title}</h3>
                                <p className="text-gray-600">{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================
          TIMELINE
      ============================================ */}
            <section className="section bg-[#0c1829] text-white relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00a3e0] rounded-full blur-[200px] opacity-10" />
                </div>

                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <span className="badge badge-white mb-4">
                            Our Journey
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading">
                            Growing Together Since 2010
                        </h2>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00a3e0] to-[#4fc3f7]" />

                            {timeline.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`relative flex items-center gap-8 mb-12 last:mb-0 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                        }`}
                                >
                                    {/* Dot */}
                                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#00a3e0] border-4 border-[#0c1829] z-10" />

                                    {/* Content */}
                                    <div className={`flex-1 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                                        <span className="text-[#4fc3f7] font-bold text-lg">{item.year}</span>
                                        <h3 className="text-xl font-bold font-heading mt-1 mb-2">{item.title}</h3>
                                        <p className="text-gray-400">{item.desc}</p>
                                    </div>

                                    {/* Spacer for alternating layout */}
                                    <div className="hidden md:block flex-1" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================================
          DOCTORS SECTION
      ============================================ */}
            <section className="section bg-[#f8fafc]">
                <div className="container">
                    <div className="text-center mb-16">
                        <span className="badge badge-primary mb-4">
                            Meet Our Team
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829] mb-4">
                            Expert Ophthalmologists
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Our team of highly qualified specialists is committed to providing you
                            with the best possible eye care.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {doctors.map((doc, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group"
                            >
                                <div className="card overflow-hidden">
                                    {/* Image */}
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={doc.img}
                                            alt={doc.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1829]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>

                                    {/* Info */}
                                    <div className="p-6 text-center">
                                        <h3 className="text-lg font-bold font-heading text-[#0c1829] mb-1">
                                            {doc.name}
                                        </h3>
                                        <p className="text-[#00a3e0] text-sm font-medium mb-1">{doc.specialty}</p>
                                        <p className="text-gray-500 text-sm">{doc.qual}</p>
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
            <section className="section bg-white">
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
                                Ready to Experience Better Vision?
                            </h2>
                            <p className="text-lg text-white/80 mb-8">
                                Schedule your appointment today and let our experts take care of your eyes.
                            </p>
                            <Link to="/contact" className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-10 py-4 text-base">
                                Book Your Appointment
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
