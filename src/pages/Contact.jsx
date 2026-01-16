import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    ArrowRight,
    Sparkles,
    MessageSquare,
    User,
    CheckCircle,
    Calendar
} from 'lucide-react';
import heroBg from '../assets/hero_bg.png';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Visit Us',
            lines: ['Shanthi Mission Eye Hospital', 'Kottakkal, Changuvetty', 'Malappuram, Kerala, India'],
            color: 'from-blue-500 to-cyan-400'
        },
        {
            icon: Phone,
            title: 'Call Us',
            lines: ['+91 9746 333511'],
            link: 'tel:+919746333511',
            color: 'from-green-500 to-emerald-400'
        },
        {
            icon: Mail,
            title: 'Email Us',
            lines: ['shanthimission@rediffmail.com'],
            link: 'mailto:shanthimission@rediffmail.com',
            color: 'from-purple-500 to-pink-400'
        },
        {
            icon: Clock,
            title: 'Working Hours',
            lines: ['Monday - Saturday', '9:00 AM - 6:00 PM'],
            color: 'from-orange-500 to-amber-400'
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
                        alt="Contact"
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
                        Get in Touch
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-6"
                    >
                        Contact <span className="text-[#4fc3f7]">Us</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/80 max-w-2xl mx-auto"
                    >
                        We're here to help you with all your eye care needs.
                        Reach out to us for appointments, inquiries, or any questions.
                    </motion.p>
                </div>

                {/* Decorative Shape */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8fafc] to-transparent" />
            </section>

            {/* ============================================
          CONTACT CARDS
      ============================================ */}
            <section className="py-8 -mt-8 relative z-20">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
                    >
                        {contactInfo.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + idx * 0.1 }}
                                className="card p-6 text-center hover:shadow-xl transition-shadow"
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                                    <item.icon size={24} className="text-white" />
                                </div>
                                <h3 className="font-bold font-heading text-[#0c1829] mb-2">{item.title}</h3>
                                <div className="space-y-1">
                                    {item.lines.map((line, lidx) => (
                                        item.link ? (
                                            <a
                                                key={lidx}
                                                href={item.link}
                                                className="block text-gray-600 hover:text-[#00a3e0] transition-colors text-sm"
                                            >
                                                {line}
                                            </a>
                                        ) : (
                                            <p key={lidx} className="text-gray-600 text-sm">{line}</p>
                                        )
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ============================================
          MAIN CONTACT SECTION
      ============================================ */}
            <section className="section pt-10">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

                        {/* Left: Map & Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            {/* Map */}
                            <div className="card p-3 h-[350px] md:h-[400px] overflow-hidden">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15664.673846610052!2d75.9554443!3d11.0264006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64a8c909d7323%3A0xe5a3637e108d1d8c!2sKottakkal%2C%20Kerala!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, borderRadius: '1.25rem' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="opacity-90 hover:opacity-100 transition-opacity"
                                />
                            </div>

                            {/* Quick Contact */}
                            <div className="card p-8 bg-gradient-to-br from-[#0c1829] to-[#1e3a5f] text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-[#00a3e0] rounded-full blur-[100px] opacity-20" />

                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold font-heading mb-4">Quick Contact</h3>
                                    <p className="text-white/70 mb-6">
                                        Prefer to talk? Call us directly or send a WhatsApp message for immediate assistance.
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <a
                                            href="tel:+919746333511"
                                            className="btn bg-white text-[#0c1829] hover:bg-gray-100 flex-1 justify-center"
                                        >
                                            <Phone size={18} />
                                            Call Now
                                        </a>
                                        <a
                                            href="https://wa.me/919746333511"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-ghost flex-1 justify-center"
                                        >
                                            <MessageSquare size={18} />
                                            WhatsApp
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right: Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="card p-8 md:p-10">
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bold font-heading text-[#0c1829] mb-2">
                                        Send us a Message
                                    </h2>
                                    <p className="text-gray-600">
                                        Fill out the form below and we'll get back to you as soon as possible.
                                    </p>
                                </div>

                                {isSubmitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center py-12"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                            <CheckCircle size={40} className="text-green-500" />
                                        </div>
                                        <h3 className="text-xl font-bold font-heading text-[#0c1829] mb-2">
                                            Message Sent!
                                        </h3>
                                        <p className="text-gray-600">
                                            Thank you for contacting us. We'll respond within 24 hours.
                                        </p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Full Name *
                                                </label>
                                                <div className="relative">
                                                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        required
                                                        className="input pl-12"
                                                        placeholder="Your name"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Phone Number *
                                                </label>
                                                <div className="relative">
                                                    <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        required
                                                        className="input pl-12"
                                                        placeholder="+91 98765 43210"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Email Address
                                            </label>
                                            <div className="relative">
                                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="input pl-12"
                                                    placeholder="your@email.com"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Subject *
                                            </label>
                                            <div className="relative">
                                                <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                                <select
                                                    name="subject"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    required
                                                    className="input pl-12 appearance-none cursor-pointer"
                                                >
                                                    <option value="">Select a subject</option>
                                                    <option value="appointment">Book Appointment</option>
                                                    <option value="consultation">General Consultation</option>
                                                    <option value="training">Training Program Inquiry</option>
                                                    <option value="feedback">Feedback</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Message *
                                            </label>
                                            <div className="relative">
                                                <MessageSquare size={18} className="absolute left-4 top-4 text-gray-400" />
                                                <textarea
                                                    name="message"
                                                    rows="4"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    required
                                                    className="input pl-12 resize-none"
                                                    placeholder="How can we help you?"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="btn btn-primary w-full py-4 text-base justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send size={18} />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ============================================
          FAQ / ADDITIONAL INFO
      ============================================ */}
            <section className="section bg-white">
                <div className="container max-w-4xl">
                    <div className="text-center mb-12">
                        <span className="badge badge-primary mb-4">
                            Frequently Asked
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-[#0c1829]">
                            Common Questions
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {[
                            {
                                q: 'Do I need an appointment for a general checkup?',
                                a: 'While walk-ins are welcome, we recommend booking an appointment to minimize wait times and ensure you get dedicated attention from our doctors.'
                            },
                            {
                                q: 'What should I bring for my first visit?',
                                a: 'Please bring any previous eye examination reports, current glasses or contact lens prescription, and a list of medications you are currently taking.'
                            },
                            {
                                q: 'Is emergency care available?',
                                a: 'Yes, we provide emergency eye care services. For urgent cases outside working hours, please call our emergency hotline at +91 9746 333511.'
                            },
                            {
                                q: 'What payment methods do you accept?',
                                a: 'We accept cash, all major credit/debit cards, UPI payments, and select insurance plans. Please inquire about specific insurance coverage.'
                            },
                        ].map((faq, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="card p-6 hover:shadow-md transition-shadow"
                            >
                                <h3 className="text-lg font-bold text-[#0c1829] mb-2">{faq.q}</h3>
                                <p className="text-gray-600">{faq.a}</p>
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
                                Ready to Visit Us?
                            </h2>
                            <p className="text-lg text-white/80 mb-8">
                                Don't wait to take care of your vision. Book your appointment today and
                                experience the SMEH difference.
                            </p>
                            <a
                                href="tel:+919746333511"
                                className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-10 py-4"
                            >
                                <Phone size={18} />
                                Call +91 9746 333511
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
