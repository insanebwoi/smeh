import React from 'react';
import { Link } from 'react-router-dom';
import {
    Phone,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    Clock,
    ArrowUpRight,
    Heart
} from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Departments', path: '/departments' },
        { name: 'Training', path: '/training' },
        { name: 'Contact', path: '/contact' },
    ];

    const services = [
        'General Consultation',
        'Cataract Surgery',
        'Glaucoma Treatment',
        'Pediatric Eye Care',
        'Vision Therapy',
        'Emergency Care',
    ];

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Youtube, href: '#', label: 'Youtube' },
    ];

    return (
        <footer className="relative bg-[#0c1829] text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#00a3e0] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4fc3f7] rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
            </div>

            {/* Main Footer Content */}
            <div className="relative">
                {/* Top CTA Section */}
                <div className="border-b border-white/10">
                    <div className="container py-12 md:py-16">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div className="text-center lg:text-left">
                                <h3 className="text-2xl md:text-3xl font-bold font-heading mb-2">
                                    Ready to See the World Clearly?
                                </h3>
                                <p className="text-gray-400 text-lg">
                                    Book your appointment today and experience world-class eye care.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="tel:+919746333511"
                                    className="btn bg-white text-[#0c1829] hover:bg-gray-100 px-8 py-4"
                                >
                                    <Phone size={18} />
                                    Call Now
                                </a>
                                <Link
                                    to="/contact"
                                    className="btn btn-primary px-8 py-4"
                                >
                                    Book Appointment
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="container py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

                        {/* Brand Column */}
                        <div className="lg:col-span-4 space-y-6">
                            <Link to="/" className="inline-flex items-center gap-3">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center shadow-lg shadow-[#00a3e0]/20">
                                    <span className="text-white text-2xl font-bold font-heading">S</span>
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold font-heading tracking-tight">SMEH</h2>
                                    <span className="text-xs text-gray-400 uppercase tracking-widest">Eye Hospital</span>
                                </div>
                            </Link>

                            <p className="text-gray-400 leading-relaxed max-w-sm">
                                Shanthi Mission Eye Hospital is dedicated to providing exceptional eye care services
                                with compassion and clinical excellence. Your vision is our mission.
                            </p>

                            {/* Social Links */}
                            <div className="flex items-center gap-3 pt-2">
                                {socialLinks.map((social, idx) => (
                                    <a
                                        key={idx}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#00a3e0] hover:text-white hover:border-[#00a3e0] transition-all duration-300"
                                    >
                                        <social.icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="lg:col-span-2">
                            <h4 className="text-lg font-bold mb-6 relative">
                                Quick Links
                                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#00a3e0] to-[#4fc3f7] rounded-full" />
                            </h4>
                            <ul className="space-y-3">
                                {quickLinks.map((link, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to={link.path}
                                            className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2 group"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#00a3e0] opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div className="lg:col-span-3">
                            <h4 className="text-lg font-bold mb-6 relative">
                                Our Services
                                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#00a3e0] to-[#4fc3f7] rounded-full" />
                            </h4>
                            <ul className="space-y-3">
                                {services.map((service, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to="/services"
                                            className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2 group"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#00a3e0] opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {service}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="lg:col-span-3">
                            <h4 className="text-lg font-bold mb-6 relative">
                                Contact Us
                                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#00a3e0] to-[#4fc3f7] rounded-full" />
                            </h4>
                            <ul className="space-y-5">
                                <li className="flex gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 flex items-center justify-center text-[#00a3e0] shrink-0">
                                        <MapPin size={18} />
                                    </div>
                                    <div>
                                        <span className="text-gray-400 text-sm leading-relaxed">
                                            Shanthi Mission Eye Hospital<br />
                                            Kottakkal, Changuvetty<br />
                                            Malappuram, Kerala
                                        </span>
                                    </div>
                                </li>
                                <li className="flex gap-4 items-center">
                                    <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 flex items-center justify-center text-[#00a3e0] shrink-0">
                                        <Phone size={18} />
                                    </div>
                                    <a href="tel:+919746333511" className="text-gray-400 hover:text-white transition-colors">
                                        +91 9746 333511
                                    </a>
                                </li>
                                <li className="flex gap-4 items-center">
                                    <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 flex items-center justify-center text-[#00a3e0] shrink-0">
                                        <Mail size={18} />
                                    </div>
                                    <a href="mailto:shanthimission@rediffmail.com" className="text-gray-400 hover:text-white transition-colors break-all text-sm">
                                        shanthimission@rediffmail.com
                                    </a>
                                </li>
                                <li className="flex gap-4 items-center">
                                    <div className="w-10 h-10 rounded-xl bg-[#00a3e0]/10 flex items-center justify-center text-[#00a3e0] shrink-0">
                                        <Clock size={18} />
                                    </div>
                                    <span className="text-gray-400 text-sm">
                                        Mon - Sat: 9:00 AM - 6:00 PM
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10">
                    <div className="container py-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                            <p className="flex items-center gap-1.5 text-center md:text-left">
                                © {currentYear} Shanthi Mission Eye Hospital. Made with
                                <Heart size={14} className="text-red-500 fill-red-500" />
                                in Kerala
                            </p>
                            <div className="flex items-center gap-6">
                                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                                <a href="#" className="hover:text-white transition-colors">Medical Disclaimer</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
