import React, { useState } from 'react';

const ContactForm = () => {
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
    );
};

export default ContactForm;
