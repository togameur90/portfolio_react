import React, { useState, useEffect, useRef } from 'react';

import dev1 from '../assets/images/projet/portfolio_dev/meteo.png';
import dev2 from '../assets/images/projet/portfolio_dev/dvds.png';

import crea1 from '../assets/images/projet/portfolio_crea/iut.png';
import crea2 from '../assets/images/projet/portfolio_crea/pub.png';
import crea3 from '../assets/images/projet/portfolio_crea/SAE103 - Charte Graphique.pdf';
import crea4 from '../assets/images/projet/portfolio_crea/ballon.png';
import crea5 from '../assets/images/projet/portfolio_crea/fildariane.png';
import crea6 from '../assets/images/projet/portfolio_crea/Affiche_secu_r.png';
import crea7 from '../assets/images/projet/portfolio_crea/magazine_page.pdf';

import com1 from '../assets/images/projet/portfolio_com/affiche-theoricien.pdf';
import com2 from '../assets/images/projet/portfolio_com/teaser_refrenome.png';
import com3 from '../assets/images/projet/portfolio_com/rapport_dvd.pdf';
import com4 from '../assets/images/projet/portfolio_com/audit-temu.pdf';
import com5 from '../assets/images/projet/portfolio_com/articles-sport-ia.pdf';
import com6 from '../assets/images/projet/portfolio_com/communique-froide.pdf';

import light1 from '../assets/images/projet/portfolio_lum/PPP - Fiche Metier.png';
import light2 from '../assets/images/projet/portfolio_lum/SAE204 - Diaporama Oral.pdf';
import light3 from '../assets/images/light.jpg';

const isYouTube = (src) =>
    typeof src === 'string' && (src.includes('youtube.com') || src.includes('youtu.be'));

const isPDF = (src) =>
    typeof src === 'string' && src.toLowerCase().includes('.pdf');

const isImageSrc = (src) =>
    typeof src === 'string' && /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(src);

const getLinkConfig = (link, img) => {
    if (isYouTube(link)) {
        return { label: 'Voir la vidéo', type: 'youtube', href: link };
    }
    if (isPDF(link)) {
        return { label: 'Voir le PDF', type: 'pdf', href: link };
    }
    if (isPDF(img)) {
        return { label: 'Voir le PDF', type: 'pdf', href: img };
    }
    if (isImageSrc(img)) {
        return { label: "Voir l'image", type: 'image', href: img };
    }
    return null;
};

const PdfThumbnail = ({ pdfSrc, alt }) => {
    const canvasRef = useRef(null);
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const renderPDF = async () => {
            try {
                if (!window.pdfjsLib) {
                    await new Promise((resolve, reject) => {
                        const script = document.createElement('script');
                        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
                        script.onload = resolve;
                        script.onerror = reject;
                        document.head.appendChild(script);
                    });
                    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
                        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                }

                const pdf = await window.pdfjsLib.getDocument({
                    url: pdfSrc,
                    disableFontFace: true,
                    cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/',
                    cMapPacked: true,
                }).promise;
                if (cancelled) return;

                const page = await pdf.getPage(1);
                if (cancelled) return;

                const canvas = canvasRef.current;
                if (!canvas) return;

                const desiredWidth = 400;
                const viewport = page.getViewport({ scale: 1 });
                const scale = desiredWidth / viewport.width;
                const scaledViewport = page.getViewport({ scale });

                canvas.width = scaledViewport.width;
                canvas.height = scaledViewport.height;

                await page.render({
                    canvasContext: canvas.getContext('2d'),
                    intent: 'print',
                    viewport: scaledViewport,
                }).promise;

                if (!cancelled) setLoaded(true);
            } catch (e) {
                if (!cancelled) setError(true);
            }
        };

        renderPDF();
        return () => { cancelled = true; };
    }, [pdfSrc]);

    if (error) {
        return (
            <div className="pdf-thumbnail-fallback">
                <span>📄</span>
                <p>Aperçu indisponible</p>
            </div>
        );
    }

    return (
        <div className="pdf-thumbnail-wrapper">
            {!loaded && (
                <div className="pdf-thumbnail-loading">
                    <span>Chargement…</span>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="pdf-thumbnail-canvas"
                style={{ opacity: loaded ? 1 : 0 }}
                aria-label={alt}
            />
        </div>
    );
};

const projectsData = [
    {
        id: "dev",
        category: "💻 Développement Web",
        description: "Retrouvez ici mes réalisations techniques et projets web.",
        items: [
            {
                id: 1,
                title: "Application Météo (St-Lô)",
                tags: ["HTML", "CSS", "JS", "API"],
                desc: "Développement complet d'une application web interactive affichant la météo en temps réel pour la ville de Saint-Lô. Ce projet m'a permis d'exploiter une API externe (OpenWeather), de gérer des requêtes asynchrones en JavaScript et d'intégrer une interface utilisateur dynamique et responsive.",
                img: dev1,
                link: "https://meteo303.netlify.app"
            },
            {
                id: 2,
                title: "Site de Location de DVD",
                tags: ["PHP", "MYSQL", "HTML", "JS"],
                desc: "Conception et développement d'un site web dynamique destiné à la gestion d'une boutique de location de DVD. Le projet inclut la création d'une base de données MySQL pour stocker le catalogue, ainsi que le développement du back-end en PHP pour gérer les requêtes clients et l'affichage dynamique.",
                img: dev2,
                link: "#"
            }
        ]
    },
    {
        id: "crea",
        category: "🎨 Création Numérique",
        description: "Mes travaux en design, UI/UX, audiovisuel et identité visuelle.",
        items: [
            { id: 3, title: "Vidéo Promotion de l'IUT", tags: ["VIDÉO", "MONTAGE", "RÉALISATION"], desc: "Réalisation de A à Z d'une vidéo promotionnelle pour mettre en valeur les formations et la vie étudiante de l'IUT.", img: crea1, link: "https://www.youtube.com/watch?v=T17PpKr_NLo" },
            { id: 4, title: "Publicité Produit", tags: ["VIDÉO", "MARKETING", "MONTAGE"], desc: "Création d'un spot publicitaire fictif centré sur la valorisation esthétique et commerciale d'un produit.", img: crea2, link: "https://www.youtube.com/watch?v=N-9tuU_IBKY" },
            { id: 5, title: "Charte Graphique BUT MMI", tags: ["ILLUSTRATOR", "BRANDING", "IDENTITÉ VISUELLE"], desc: "Élaboration d'une charte graphique complète pour la formation BUT MMI.", img: crea3, link: "#" },
            { id: 6, title: "Motion Design Ballon", tags: ["MOTION DESIGN", "AFTER EFFECTS", "ANIMATION"], desc: "Conception d'une animation en motion design mettant en scène un ballon connecté.", img: crea4, link: "https://www.youtube.com/watch?v=Dvy7tuPY9NU" },
            { id: 7, title: "Le Fil d'Ariane", tags: ["PRODUCTION VIDÉO", "SCÉNARIO", "FOND VERT"], desc: "Scénarisation, tournage et post-production d'une émission culturelle et humoristique.", img: crea5, link: "https://www.youtube.com/watch?v=4klq8XCu6MU" },
            { id: 8, title: "Affiche Sécurité Routière", tags: ["GRAPHISME", "PHOTOSHOP", "COMMUNICATION"], desc: "Création d'une affiche percutante dans le cadre d'une campagne de sensibilisation.", img: crea6, link: "#" },
            { id: 9, title: "Magazine Xbox", tags: ["INDESIGN", "MISE EN PAGE", "ÉDITION"], desc: "Conception éditoriale et mise en page d'une double page de magazine.", img: crea7, link: "#" }
        ]
    },
    {
        id: "com",
        category: "📣 Communication",
        description: "Stratégies digitales, relations presse, rédaction et analyses.",
        items: [
            { id: 10, title: "Affiche Théoricien", tags: ["COMMUNICATION", "PRINT", "MISE EN PAGE"], desc: "Réalisation d'une affiche infographique pour présenter les travaux d'Edward T. Hall.", img: com1, link: "#" },
            { id: 11, title: "Teaser Projet Réfrénome", tags: ["COMMUNICATION", "VIDÉO", "STORYTELLING"], desc: "Écriture et montage d'un teaser vidéo percutant pour 'Réfrénome'.", img: com2, link: "https://www.youtube.com/watch?v=3jpFq4mbdDY" },
            { id: 12, title: "Rapport Site DVD's", tags: ["GESTION DE PROJET", "ANALYSE", "RÉDACTION"], desc: "Rédaction d'un dossier technique accompagnant le développement du site de location de DVD.", img: com3, link: "#" },
            { id: 13, title: "Audit Communication (TEMU)", tags: ["AUDIT", "MARKETING DIGITAL", "ECO-GESTION"], desc: "Conduite d'un audit approfondi de la plateforme e-commerce TEMU.", img: com4, link: "#" },
            { id: 14, title: "Blog Sport & Tech", tags: ["RÉDACTION WEB", "VEILLE TECHNOLOGIQUE", "JOURNALISME"], desc: "Rédaction de plusieurs articles explorant l'IA dans le sport de haut niveau.", img: com5, link: "#" },
            { id: 15, title: "Communiqué de presse ColdAll", tags: ["RELATIONS PRESSE", "RÉDACTION", "STRATÉGIE"], desc: "Élaboration d'une stratégie de relations presse pour le projet fictif 'ColdAll'.", img: com6, link: "#" }
        ]
    },
    {
        id: "light",
        category: "💡 Lumière & Son",
        description: "Mes prestations scéniques, recherches et créations d'ambiances.",
        items: [
            { id: 16, title: "Fiche Métier - Régisseur Lumière", tags: ["ORIENTATION", "RECHERCHE", "MISE EN PAGE"], desc: "Travail de recherche sur le métier de Régisseur Lumière dans le cadre de mon PPP.", img: light1, link: "#" },
            { id: 17, title: "Mon Parcours (SAE204)", tags: ["ORAL", "PRÉSENTATION", "PARCOURS PRO"], desc: "Support visuel pour une soutenance orale détaillant mon projet professionnel.", img: light2, link: "#" },
            { id: 18, title: "Soirée Mix & Lumière", tags: ["RÉGIE", "DMX", "DJING", "ÉVÉNEMENTIEL"], desc: "Organisation et exécution d'une prestation scénique lors d'un événement étudiant.", img: light3, link: "#" }
        ]
    }
];

const ProjectThumbnail = ({ img, title }) => {
    if (isPDF(img)) {
        return <PdfThumbnail pdfSrc={img} alt={title} />;
    }
    return <img src={img} alt={title} className="project-image" />;
};

const ProjectActionButton = ({ project }) => {
    const config = getLinkConfig(project.link, project.img);

    if (!config) return null;

    return (
        <a
            href={config.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-link project-link--${config.type}`}
        >
            {config.label} <span className="arrow">→</span>
        </a>
    );
};

const Projects = ({ setCurrentPage, setSelectedProject }) => {
    const [activeSection, setActiveSection] = useState('dev');
    const [searchTerm, setSearchTerm] = useState('');

    const devRef = useRef(null);
    const creaRef = useRef(null);
    const comRef = useRef(null);
    const lightRef = useRef(null);

    const sectionRefs = { dev: devRef, crea: creaRef, com: comRef, light: lightRef };

    useEffect(() => {
        document.title = "Tom Marcheron - Projets";

        const targetSection = sessionStorage.getItem('targetProjectSection');
        if (targetSection) {
            setTimeout(() => scrollToSection(targetSection), 100);
            sessionStorage.removeItem('targetProjectSection');
        }
    }, []);

    const scrollToSection = (id) => {
        setActiveSection(id);
        const element = sectionRefs[id].current;
        if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 40;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    const handleSearch = (e) => setSearchTerm(e.target.value.toLowerCase());

    return (
        <section id="projets" className="projects-section">
            <div className="projects-hero">
                <div className="hero-badge"><span>PORTFOLIO</span></div>
                <h1 className="hero-title projects-title">
                    Mes <span className="text-highlight">Projets</span>
                </h1>
                <p className="hero-subtitle">
                    Découvrez l'ensemble de mes réalisations, réparties par domaine d'expertise.
                </p>

                <div className="projects-search-container">
                    <input
                        type="text"
                        placeholder="Rechercher par titre ou tag (ex: Vidéo, WordPress)..."
                        className="projects-search"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>

                <div className="projects-nav">
                    {projectsData.map((section) => (
                        <button
                            key={section.id}
                            className={`project-nav-btn ${activeSection === section.id ? 'active' : ''}`}
                            onClick={() => scrollToSection(section.id)}
                        >
                            {section.category}
                        </button>
                    ))}
                </div>
            </div>

            <div className="projects-container">
                {projectsData.map((section) => {
                    const filteredItems = section.items.filter(item =>
                        item.title.toLowerCase().includes(searchTerm) ||
                        item.tags.some(tag => tag.toLowerCase().includes(searchTerm))
                    );

                    if (filteredItems.length === 0) return null;

                    return (
                        <div key={section.id} className="project-category-block" ref={sectionRefs[section.id]}>
                            <div className="category-header">
                                <h2 className="category-title">{section.category}</h2>
                                <div className="category-divider-blue"></div>
                                <p className="category-desc">{section.description}</p>
                            </div>

                            <div className="projects-grid">
                                {filteredItems.map((project) => (
                                    <div key={project.id} className="project-card">
                                        <div className="project-image-container">
                                            <ProjectThumbnail img={project.img} title={project.title} />
                                            <div className="project-overlay">
                                                <span className="project-overlay-text">Découvrir</span>
                                            </div>
                                        </div>

                                        <div className="project-content">
                                            <div className="project-tags">
                                                {project.tags.map((tag, i) => (
                                                    <span key={i} className="project-tag">{tag}</span>
                                                ))}
                                            </div>
                                            <h3 className="project-title">{project.title}</h3>
                                            <p className="project-desc">{project.desc}</p>

                                            <ProjectActionButton project={project} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Projects;