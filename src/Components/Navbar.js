import React, { useState } from 'react';
import logo from '../assets/icons/logo.png';
import linkedinIcon from '../assets/icons/linkedin.png';

const Navbar = ({ currentPage, setCurrentPage }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNavClick = (page) => {
        setCurrentPage(page);
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <a href="/" className="navbar-logo" onClick={(e) => { e.preventDefault(); handleNavClick('accueil'); }}>
                <img src={logo} alt="MonPortfolio Logo" />
            </a>

            <div className={`hamburger ${isMenuOpen ? 'toggle' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </div>

            <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('accueil'); }} className={currentPage === 'accueil' ? 'navbar-link active' : 'navbar-link'}>Accueil</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('apropos'); }} className={currentPage === 'apropos' ? 'navbar-link active' : 'navbar-link'}>A propos</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('competences'); }} className={currentPage === 'competences' ? 'navbar-link active' : 'navbar-link'}>Compétences</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('projets'); }} className={currentPage === 'projets' ? 'navbar-link active' : 'navbar-link'}>Projets</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }} className={currentPage === 'contact' ? 'navbar-link active' : 'navbar-link'}>Contact</a></li>

                <li className="mobile-social">
                    <a href="https://www.linkedin.com/in/tom-marcheron-35b087357/" target="_blank" rel="noreferrer">
                        <img src={linkedinIcon} alt="LinkedIn" className="linkedin-icon" />
                    </a>
                </li>
            </ul>

            <div className="navbar-social desktop-social">
                <a href="https://www.linkedin.com/in/tom-marcheron-35b087357/" target="_blank" rel="noreferrer">
                    <img src={linkedinIcon} alt="LinkedIn" className="linkedin-icon" />
                </a>
            </div>
        </nav>
    );
};

export default Navbar;
