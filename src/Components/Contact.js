import React, { useEffect } from 'react';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';

const Contact = () => {
    useEffect(() => {
        document.title = "Tom Marcheron - Contact";
    }, []);

    return (
        <section className="contact-section">
            <div className="contact-wrapper">


                <div className="skills-header">
                    <div className="hero-badge"><span>CONTACT</span></div>
                    <h1 className="hero-title">
                        Parlons de votre <span className="text-highlight">projet</span>
                    </h1>
                    <p className="hero-subtitle">
                        Une idée, un projet, une question ? Je suis disponible et réponds rapidement.
                    </p>
                </div>

                <div className="contact-body">
                    <ContactInfo />
                    <ContactForm />
                </div>
            </div>
        </section>
    );
};

export default Contact;