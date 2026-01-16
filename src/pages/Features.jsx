import React from 'react';
import { motion } from 'framer-motion';
import {
    UserCheck,
    Star,
    MapPin,
    Bus,
    Car,
    HeartHandshake,
    Clock,
    Shield,
    Sparkles,
    ArrowRight,
    CheckCircle,
    Phone,
    Wifi,
    Accessibility,
    Languages,
    CreditCard
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero_bg.png';

const Features = () => {
    const mainFeatures = [
        {
            icon: UserCheck,
            title: 'Experienced Medical Team',
            desc: 'Our team of highly qualified ophthalmologists brings decades of combined experience and specialized training from renowned institutions.',
            color: 'from-blue-500 to-cyan-400'
        },
        {
            icon: Star,
            title: 'Personalized Treatment Plans',
            desc: 'Every patient receives a customized care plan tailored to their specific condition, lifestyle, and treatment goals.',
            color: 'from-amber-500 to-orange-400'
        },
        {
            icon: MapPin,
            title: 'Easily Accessible Location',
            desc: 'Located in the heart of Kottakkal, our hospital is easily accessible from all major areas of Malappuram district.',
            color: 'from-green-500 to-emerald-400'
        },
        {
            icon: Bus,
            title: 'Public Transport Connectivity',
            desc: 'Well-connected by public transport with bus stops and auto stands nearby for your convenience.',
            color: 'from-purple-500 to-pink-400'
        },
        {
            icon: Car,
            title: 'Ample Parking Space',
            desc: 'Spacious parking facility available for private vehicles ensuring a hassle-free visit to the hospital.',
            color: 'from-red-500 to-rose-400'
        },
        {
            icon: HeartHandshake,
            title: 'Comfortable Care Environment',
            desc: 'Clean, air-conditioned facilities with comfortable seating areas designed for patient and family comfort.',
            color: 'from-teal-500 to-cyan-400'
        },
    ];

    const additionalFeatures = [
        { icon: Clock, label: 'Minimal Wait Times' },
        { icon: Shield, label: 'Sterilized Equipment' },
        { icon: Wifi, label: 'Free WiFi' },
        { icon: Accessibility, label: 'Wheelchair Access' },
        { icon: Languages, label: 'Multilingual Staff' },
        { icon: CreditCard, label: 'Multiple Payment Options' },
    ];

    const testimonials = [
        {
            quote: "The doctors were extremely thorough and took the time to explain everything. My vision has improved significantly after the surgery.",
            name: "Fatima K.",
            rating: 5
        },
        {
            quote: "Clean facilities, friendly staff, and professional care. I highly recommend SMEH for anyone looking for quality eye care.",
            name: "Rahul M.",
            rating: 5
        },
        {
            quote: "Affordable treatment without compromising on quality. The entire team made my experience comfortable and stress-free.",
            name: "Priya S.",
            rating: 5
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
                        alt="Features"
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
                        Why Choose Us
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6"
                    >
                        Features & <span className="text-[#4fc3f7]">Facilities</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/80 max-w-2xl mx-auto"
                    >
                        Discover why thousands of patients trust us with their vision care.
                    </motion.p>
                </div>

                {/* Decorative Shape */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8fafc] to-transparent" />
            </section>

            {/* ============================================
          MAIN FEATURES GRID
      ============================================ */}
            <section className="section pt-10">
                <div className="container">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {mainFeatures.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group"
                            >
                                <div className="card h-full p-8 text-center hover:shadow-xl hover:border-[#00a3e0]/20 transition-all duration-300">
                                    {/* Icon */}
                                    <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                        <feature.icon size={36} className="text-white" />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-xl font-bold font-heading text-[#0c1829] mb-4 group-hover:text-[#00a3e0] transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================
          ADDITIONAL FACILITIES
      ============================================ */}
            <section className="section bg-white">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="badge badge-primary mb-6">
                                Patient Experience
                            </span>

                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829] mb-6">
                                Everything for Your{' '}
                                <span className="text-[#00a3e0]">Comfort</span>
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                We've designed every aspect of our hospital with patient comfort in mind.
                                From the moment you walk in to the time you leave, we ensure a smooth,
                                pleasant experience.
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                {additionalFeatures.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="flex items-center gap-3 p-4 rounded-2xl bg-[#f8fafc] border border-gray-100"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 flex items-center justify-center">
                                            <item.icon size={18} className="text-[#00a3e0]" />
                                        </div>
                                        <span className="font-medium text-[#0c1829] text-sm">{item.label}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="image-rounded h-[400px] md:h-[500px]">
                                <img
                                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                                    alt="Hospital Interior"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Floating Stats */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 glass-card p-6"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center">
                                        <CheckCircle size={28} className="text-white" />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold font-heading text-[#0c1829]">98%</div>
                                        <div className="text-sm text-gray-600">Patient Satisfaction</div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ============================================
          TESTIMONIALS
      ============================================ */}
            <section className="section bg-[#0c1829] text-white relative overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#00a3e0] rounded-full blur-[200px] opacity-10" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#4fc3f7] rounded-full blur-[200px] opacity-10" />
                </div>

                <div className="container relative z-10">
                    <div className="text-center mb-16">
                        <span className="badge badge-white mb-4">
                            Testimonials
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading">
                            What Our Patients Say
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((testimonial, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
                            >
                                {/* Stars */}
                                <div className="flex gap-1 mb-6">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="text-white/80 leading-relaxed mb-6 text-lg">
                                    "{testimonial.quote}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center text-white font-bold">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-semibold">{testimonial.name}</div>
                                        <div className="text-sm text-white/60">Verified Patient</div>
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
                                Experience These Features Yourself
                            </h2>
                            <p className="text-lg text-white/80 mb-8">
                                Visit SMEH and see why we're the trusted choice for eye care in Malappuram.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Link to="/contact" className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-10 py-4 w-full sm:w-auto justify-center">
                                    Book Appointment
                                    <ArrowRight size={18} />
                                </Link>
                                <a href="tel:+919746333511" className="btn btn-ghost px-10 py-4 w-full sm:w-auto justify-center">
                                    <Phone size={18} />
                                    Call Now
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Features;
