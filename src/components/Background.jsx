import React, { useEffect, useState } from 'react';

const Background = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="bg-fixed">
            {/* Mesh Gradients */}
            <div className="blob" style={{
                top: '10%',
                left: '10%',
                width: '40vw',
                height: '40vw',
                background: 'var(--accent-glow)',
            }}></div>
            <div className="blob" style={{
                bottom: '10%',
                right: '10%',
                width: '35vw',
                height: '35vw',
                background: 'var(--secondary-glow)',
                animationDelay: '-5s'
            }}></div>

            {/* Interactive Mouse Glow */}
            <div style={{
                position: 'fixed',
                top: mousePos.y,
                left: mousePos.x,
                transform: 'translate(-50%, -50%)',
                width: '300px',
                height: '300px',
                background: 'var(--accent-glow)',
                filter: 'blur(100px)',
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: -1,
                opacity: 0.4,
                transition: 'all 0.15s ease-out'
            }}></div>

            {/* Grid Overlay */}
            <div className="bg-fixed grid-overlay"></div>

            {/* Noise Texture */}
            <div className="bg-fixed noise"></div>

            {/* Vignette */}
            <div style={{
                position: 'fixed',
                inset: 0,
                background: 'radial-gradient(circle at center, transparent 0%, rgba(3, 0, 20, 0.4) 100%)',
                pointerEvents: 'none',
            }}></div>

            {/* Scanline */}
            <div className="scanline"></div>
        </div>
    );
};

export default Background;
