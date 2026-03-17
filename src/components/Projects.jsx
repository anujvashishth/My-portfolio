import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "EcoSphere 3D",
        description: "An environmental tracking dashboard with interactive 3D visualizations.",
        tech: ["React", "Three.js", "Firebase"],
        github: "#",
        live: "#"
    },
    {
        title: "NeuroLink UI",
        description: "A futuristic SaaS landing page with advanced glassmorphism and animations.",
        tech: ["Next.js", "Framer Motion", "Stripe"],
        github: "#",
        live: "#"
    },
    {
        title: "Void Chat",
        description: "Real-time encrypted messaging app with a sleek dark minimalist aesthetic.",
        tech: ["Node.js", "Socket.io", "React"],
        github: "#",
        live: "#"
    }
];

const Projects = () => {
    return (
        <section id="projects">
            <motion.h2
                className="gradient-text"
                style={{ fontSize: '2.5rem', marginBottom: '50px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Featured Projects
            </motion.h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px'
            }}>
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="glass-card"
                        style={{ padding: '30px', borderRadius: '20px' }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h3 style={{ marginBottom: '15px' }}>{project.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.6' }}>
                            {project.description}
                        </p>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', flexWrap: 'wrap' }}>
                            {project.tech.map((t, i) => (
                                <span key={i} style={{
                                    fontSize: '0.8rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(255,255,255,0.1)'
                                }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <a href={project.github} style={{ color: 'white' }}><Github size={20} /></a>
                            <a href={project.live} style={{ color: 'white' }}><ExternalLink size={20} /></a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
