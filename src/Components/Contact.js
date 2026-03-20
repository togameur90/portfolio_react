import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({ nom: '', email: '', message: '' });
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch('https://formspree.io/f/myknvwye', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    name: formData.nom,
                    email: formData.email,
                    message: formData.message,
                }),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ nom: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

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

                    <div>
                        <h2 className="about-subtitle">Me contacter directement</h2>

                        <a href="mailto:tom.marcheron@gmail.com" className="contact-link-card">
                            <span className="contact-link-icon">✉</span>
                            <div>
                                <span className="profile-label">Email</span>
                                <span className="contact-link-value">tom.marcheron@gmail.com</span>
                            </div>
                        </a>

                        <a href="https://github.com/togameur90" target="_blank" rel="noopener noreferrer" className="contact-link-card">
                            <span className="contact-link-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                                </svg>
                            </span>
                            <div>
                                <span className="profile-label">GitHub</span>
                                <span className="contact-link-value">github.com/togameur90</span>
                            </div>
                        </a>

                        <a href="https://www.linkedin.com/in/tom-marcheron-35b087357/" target="_blank" rel="noopener noreferrer" className="contact-link-card">
                            <span className="contact-link-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                </svg>
                            </span>
                            <div>
                                <span className="profile-label">LinkedIn</span>
                                <span className="contact-link-value">linkedin.com/in/tom-marcheron-35b087357/</span>
                            </div>
                        </a>
                    </div>

                    <div className="about-card about-left">
                        <h2 className="about-subtitle" style={{ marginTop: 0 }}>Envoyer un message</h2>

                        {status === 'success' && (
                            <div className="contact-alert contact-alert--success">
                                ✓ Message envoyé ! Je vous réponds rapidement.
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="contact-alert contact-alert--error">
                                ✗ Une erreur est survenue. Réessayez ou contactez-moi par email.
                            </div>
                        )}

                        <div className="contact-field">
                            <label className="profile-label" htmlFor="nom">Nom</label>
                            <input
                                id="nom"
                                name="nom"
                                type="text"
                                className="contact-input"
                                placeholder="Votre nom"
                                value={formData.nom}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label className="profile-label" htmlFor="email">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="contact-input"
                                placeholder="votre@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label className="profile-label" htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className="contact-input contact-textarea"
                                placeholder="Votre message..."
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            className={`btn btn-primary ${status === 'sending' ? 'contact-submit--loading' : ''}`}
                            style={{ width: '100%' }}
                            onClick={handleSubmit}
                            disabled={status === 'sending'}
                        >
                            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message →'}
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;