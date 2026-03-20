import React, { useState, useEffect, useRef } from 'react';

import htmlLogo from '../assets/icons/html.png';
import cssLogo from '../assets/icons/css.png';
import jsLogo from '../assets/icons/js.png';
import phpLogo from '../assets/icons/php.png';
import mysqlLogo from '../assets/icons/mysql.svg';
import psLogo from '../assets/icons/photoshop.png';
import aiLogo from '../assets/icons/illustrator.png';
import aeLogo from '../assets/icons/after_effect.png';
import prLogo from '../assets/icons/premiere.png';
import lrLogo from '../assets/icons/lightroom.png';
import sunliteLogo from '../assets/icons/sunlite.png';
import seratoLogo from '../assets/icons/serato.jpg';

const skillsData = [
    {
        id: 1,
        category: "Développement Web",
        icon: "💻",
        tools: [
            { name: "HTML", img: htmlLogo, level: 90 },
            { name: "CSS", img: cssLogo, level: 90 },
            { name: "Java Script", img: jsLogo, level: 65 },
            { name: "PHP", img: phpLogo, level: 75 },
            { name: "MySQL", img: mysqlLogo, level: 55 }
        ]
    },
    {
        id: 2,
        category: "Création Numérique",
        icon: "🎨",
        tools: [
            { name: "Photoshop", img: psLogo, level: 90 },
            { name: "Illustrator", img: aiLogo, level: 80 },
            { name: "After Effects", img: aeLogo, level: 75 },
            { name: "Premiere Pro", img: prLogo, level: 85 },
            { name: "Lightroom", img: lrLogo, level: 70 }
        ]
    },
    {
        id: 3,
        category: "Lumière & Son",
        icon: "💡",
        tools: [
            { name: "Sunlite Suite 3", img: sunliteLogo, level: 95 },
            { name: "Serato DJ Pro", img: seratoLogo, level: 90 }
        ]
    }
];

const Skills = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTool, setActiveTool] = useState(null);

    const sectionRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        document.title = "Tom Marcheron - Compétences";
    }, []);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value.toLowerCase());
    };

    return (
        <section id="competences" className="skills-section" ref={sectionRef}>
            <div className="skills-header">
                <span className="badge-purple">COMPÉTENCES</span>
                <h1 className="skills-main-title">
                    Ma boîte à outils <br />
                    <span className="highlight-purple">numérique</span>
                </h1>
                <p className="skills-subtitle">
                    Une maîtrise complète des standards de l'industrie pour donner vie à toutes<br />
                    les idées, du design à la scène.
                </p>

                <input
                    type="text"
                    placeholder="Rechercher un outil (ex: Photoshop)..."
                    className="skills-search"
                    value={searchTerm}
                    onChange={handleSearch}
                    ref={inputRef}
                />
            </div>

            <div className="skills-container">
                {skillsData.map((section) => {
                    const filteredTools = section.tools.filter(tool =>
                        tool.name.toLowerCase().includes(searchTerm)
                    );

                    if (filteredTools.length === 0) return null;

                    return (
                        <div key={section.id} className="skills-category">
                            <h2 className="category-title">
                                <span className="category-icon">{section.icon}</span>
                                {section.category}
                            </h2>
                            <hr className="category-divider" />

                            <div className="tools-grid">
                                {filteredTools.map((tool, index) => (
                                    <div
                                        key={index}
                                        className={`tool-card ${activeTool === tool.name ? 'active' : ''}`}
                                        onClick={() => setActiveTool(tool.name)}
                                    >
                                        <div className="tool-logo-wrapper">
                                            <img src={tool.img} alt={tool.name} className="tool-logo-img" />
                                        </div>
                                        <span className="tool-name">{tool.name}</span>

                                        {/* NOUVELLE SECTION : Barre de progression */}
                                        <div className="tool-progress-container">
                                            <div className="tool-progress-bar">
                                                <div
                                                    className="tool-progress-fill"
                                                    style={{ width: `${tool.level}%` }}
                                                ></div>
                                            </div>
                                            <span className="tool-progress-text">{tool.level}%</span>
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

export default Skills;