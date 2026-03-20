import React from 'react';
import Avatar from '../assets/images/avatar.png';

const About = () => {
    React.useEffect(() => {
                document.title = "Tom Marcheron - A propos";
        }, []);

    return (
        <section id="apropos" className="about-section">
            <div className="skills-header">
                    <div className="hero-badge"><span>A PROPOS</span></div>
                    <h1 className="hero-title">
                        Mon <span className="text-highlight">parcours</span>
                    </h1>
                </div>
            <div className="about-container">
                

                <div className="about-card about-left">
                    <h2 className="about-title">Qui suis-je ?</h2>
                    <div className="about-text">
                        <p>
                            Je m’appelle <strong>Tom Marcheron</strong> et je suis actuellement étudiant en Bachelor Universitaire de Technologie des Métiers du Multimédia et de l’Internet (MMI). Grâce à cette formation, je peux développer des compétences dans la communication, le design, le développement web et l'audiovisuel.
                        </p>
                        <p>
                            J’aime bien la création et la technologie, c’est pourquoi j’ai choisi d’intégrer le BUT MMI.
                        </p>
                        <br />
                        <h3 className="about-subtitle">
                            <span className="highlight-text">Une passion pour la scène</span>
                        </h3>
                        <p>
                            Passionné depuis tout petit par le mixage sonore et l’éclairage DMX, j’ai une bonne base sur l’utilisation de matériels semi-professionnels (Pioneer, lyres, SunLite...).
                        </p>
                        <p>
                            Je crée des ambiances immersives pour des événements privés. C'est plus qu'un hobby, c'est une vocation vers laquelle j'aimerais diriger ma carrière professionnelle.
                        </p>
                    </div>
                </div>

                <div className="about-card about-right">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            <img src={Avatar} alt="TM" className="avatar-icon" />
                        </div>
                    </div>
                    <div className="profile-info-container">
                        <h3 className="profile-name">Tom Marcheron</h3>
                        <span className="profile-badge">Étudiant MMI</span>

                        <ul className="profile-list">
                            <li>
                                <span className="profile-icon">🎂</span>
                                <div className="profile-detail">
                                    <span className="profile-label">ÂGE</span>
                                    <span className="profile-value">19 ans</span>
                                </div>
                            </li>
                            <li>
                                <span className="profile-icon">📍</span>
                                <div className="profile-detail">
                                    <span className="profile-label">LOCALISATION</span>
                                    <span className="profile-value">Saint-Lô, France</span>
                                </div>
                            </li>
                            <li>
                                <span className="profile-icon">🚗</span>
                                <div className="profile-detail">
                                    <span className="profile-label">MOBILITÉ</span>
                                    <span className="profile-value">Permis B</span>
                                </div>
                            </li>
                            <li>
                                <span className="profile-icon">🎓</span>
                                <div className="profile-detail">
                                    <span className="profile-label">FORMATION</span>
                                    <span className="profile-value">BUT MMI</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
