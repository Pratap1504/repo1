import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './ContactSection.css';

const ContactSection = () => {
    return (
        <section className="contact-section" id="visit-us">
            <div className="contact-container">
                {/* Map Side */}
                <div className="contact-map-wrapper">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.356372079089!2d77.62624407593259!3d12.949015987364137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1538c23e3243%3A0x6d9f75ec5a06048d!2sEjipura%20Main%20Rd%2C%20Koramangala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1709845234567!5m2!1sen!2sin"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Eventshoppe Location"
                    ></iframe>
                </div>

                {/* Details Side */}
                <div className="contact-details">
                    <h2 className="contact-title">Visit Us</h2>

                    <div className="contact-list">
                        {/* Address */}
                        <div className="contact-item">
                            <MapPin className="contact-icon" size={24} />
                            <div className="contact-info">
                                <h3>Our Office</h3>
                                <p>
                                    No.22, Sailagiri, 3rd Floor,<br />
                                    Intermediate Ring Road Ejipura,<br />
                                    Koramangala, Bengaluru – 560047
                                </p>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="contact-item">
                            <Phone className="contact-icon" size={24} />
                            <div className="contact-info">
                                <h3>Call Us</h3>
                                <p>
                                    <a href="tel:+918123400066" className="contact-link">+91-8123400066</a>
                                </p>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="contact-item">
                            <Mail className="contact-icon" size={24} />
                            <div className="contact-info">
                                <h3>Email Us</h3>
                                <p>
                                    <a href="mailto:hello@eventshoppe.com" className="contact-link">hello@eventshoppe.com</a>
                                </p>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="contact-item">
                            <Clock className="contact-icon" size={24} />
                            <div className="contact-info">
                                <h3>Business Hours</h3>
                                <p>
                                    Monday - Saturday: 10:00 AM - 7:00 PM<br />
                                    Sunday: By Appointment
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
