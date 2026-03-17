import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            padding: scrolled ? '15px 10%' : '30px 10%',
            display: 'flex',
            justifyContent: 'between',
            alignItems: 'center',
            zIndex: 100,
            transition: 'var(--transition-smooth)',
            background: scrolled ? 'rgba(3, 0, 20, 0.8)' : 'transparent',
            backdropFilter: scrolled ? 'blur(10px)' : 'none',
            borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none'
        }}>
            <div style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-1px' }}>
                ANUJ<span style={{ color: 'var(--accent-color)' }}>.</span>
            </div>

            <div style={{ display: 'flex', gap: '40px', marginLeft: 'auto' }}>
                <a href="#projects" className="nav-link">Projects</a>
                <a href="#about" className="nav-link">About</a>
                <a href="#contact" className="nav-link">Contact</a>
            </div>

            <style>{`
        .nav-link {
          text-decoration: none;
          color: var(--text-secondary);
          font-weight: 500;
          transition: var(--transition-smooth);
          font-size: 0.9rem;
        }
        .nav-link:hover {
          color: white;
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
