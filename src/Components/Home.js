import React from 'react';
import Com from '../assets/images/com.jpg';
import Crea from '../assets/images/crea.jpg';
import Dev from '../assets/images/dev.jpg';
import Light from '../assets/images/light.jpg';

const Home = ({ setCurrentPage }) => {

    React.useEffect(() => {
            document.title = "Tom Marcheron - Accueil";
    }, []);
    // Fonction pour sauvegarder la destination et changer de page
    const handleDomainClick = (sectionId) => {
        sessionStorage.setItem('targetProjectSection', sectionId);
        setCurrentPage('projets');
    };

    return (
        <section id="accueil" className="home-section">
            <div className="home-container">

                <div className="home-hero">
                    <div className="hero-badge">
                        <span>🎓 ÉTUDIANT EN BUT MMI</span>
                    </div>
                    <h1 className="hero-title">Tom <br />Marcheron</h1>
                    <p className="hero-subtitle">
                        Étudiant créatif et passionné par le <strong className="text-highlight">Design</strong>, le <strong className="text-highlight">Développement Web</strong> et l'<strong className="text-highlight">Audiovisuel</strong>.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary" onClick={() => setCurrentPage('projets')}>Découvrir mes projets</button>
                        <button className="btn btn-secondary" onClick={() => setCurrentPage('contact')}>Me contacter</button>
                    </div>
                </div>

                <div className="histoire-section">
                    <div className="histoire-card">
                        <h2 className="section-title">Mon Histoire</h2>
                        <div className="histoire-text">
                            <p>
                                Passionné depuis toujours par la technique et l'artistique, je navigue entre la rigueur du code et la liberté du design. Le BUT MMI m'offre le terrain de jeu idéal pour expérimenter et fusionner ces domaines.
                            </p>
                            <p>
                                Mon univers s'étend aussi à la scène : l'éclairage DMX et le mixage sonore sont mes passions nocturnes, où je crée des ambiances immersives.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="domaines-section">
                    <div className="domaines-header">
                        <h2 className="section-title">Mes Domaines</h2>
                        <p className="section-subtitle">Quatre piliers qui définissent mon profil hybride</p>
                    </div>

                    <div className="domaines-grid">
                        <div className="domaine-card" onClick={() => handleDomainClick('dev')} style={{ cursor: 'pointer' }}>
                            <div className="domaine-icon-container">
                                <span className="domaine-icon">💻</span>
                            </div>
                            <h3 className="domaine-title">Développement<br />Web</h3>
                            <p className="domaine-desc">Sites interactifs, applications web & intégration soignée.</p>
                            <div className="domaine-image-wrapper">
                                <img src={Dev} alt="Dev" className="domaine-image" />
                            </div>
                        </div>
                        <div className="domaine-card" onClick={() => handleDomainClick('crea')} style={{ cursor: 'pointer' }}>
                            <div className="domaine-icon-container">
                                <span className="domaine-icon">🎨</span>
                            </div>
                            <h3 className="domaine-title">Création<br />numérique</h3>
                            <p className="domaine-desc">Interfaces modernes, identités visuelles & expérience utilisateur.</p>
                            <div className="domaine-image-wrapper">
                                <img src={Crea} alt="Design" className="domaine-image" />
                            </div>
                        </div>
                        <div className="domaine-card" onClick={() => handleDomainClick('com')} style={{ cursor: 'pointer' }}>
                            <div className="domaine-icon-container">
                                <span className="domaine-icon">📣</span>
                            </div>
                            <h3 className="domaine-title">Communication</h3>
                            <p className="domaine-desc">Stratégie digitale, SEO & création de contenu impactant.</p>
                            <div className="domaine-image-wrapper">
                                <img src={Com} alt="Communication" className="domaine-image" />
                            </div>
                        </div>
                        <div className="domaine-card" onClick={() => handleDomainClick('light')} style={{ cursor: 'pointer' }}>
                            <div className="domaine-icon-container">
                                <span className="domaine-icon">💡</span>
                            </div>
                            <h3 className="domaine-title">Lumière & Son</h3>
                            <p className="domaine-desc">Régie scénique, DMX & immersion événementielle.</p>
                            <div className="domaine-image-wrapper">
                                <img src={Light} alt="Lumière et Son" className="domaine-image" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Home;