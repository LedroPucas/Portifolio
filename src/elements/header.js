import { useState, useEffect } from 'react';
import './header.css';
import logo from './images/Logo.png';

function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    useEffect(() => {
        const handleScroll = () => {
            const homeSection = document.getElementById('home');
            if (homeSection) {
                // Muda a cor apenas quando sair completamente da seção home
                const homeSectionBottom = homeSection.getBoundingClientRect().bottom;
                
                // Quando o topo da seção home sair da tela (valor negativo)
                if (homeSectionBottom <= 0) {
                    setScrolled(true);
                } else {
                    setScrolled(false);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);

        // Limpa o evento ao desmontar o componente
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className='logo-header'>
                <img src={logo} alt="Logo" className="logo" />
            </div>
            <div className='links'>
                <nav>
                    <ul>
                        <li><a href="#about">SOBRE</a></li>
                        <li><a href="#qualifications">FORMAÇÃO</a></li>
                        <li><a href="#creations">PORTIFOLIO</a></li>
                        <li><a href="#contact">CONTATO</a></li>
                    </ul>
                </nav>
            </div>
            <button className="menu-icon" onClick={toggleMenu}>
                &#9776; {/* Hamburger Icon */}
            </button>
            {menuOpen && (
                <ul className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
                    <li onClick={toggleMenu}><a href="#about">ABOUT</a></li>
                    <li onClick={toggleMenu}><a href="#">PORTIFOLIO</a></li>
                    <li onClick={toggleMenu}><a href="#">FORMATION</a></li>
                    <li onClick={toggleMenu}><a href="#">CONTACT</a></li>
                </ul>
            )}
        </div>
    )
}

export default Header;