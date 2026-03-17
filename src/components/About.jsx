import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>About Me</h2>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '20px' }}>
                        I am a passionate Full-Stack Developer with a deep interest in 3D web technologies.
                        My journey into world of programming started with a curiosity about how digital
                        interfaces can feel more "alive".
                    </p>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                        Today, I focus on building high-performance, visually stunning web applications
                        that push the boundaries of what's possible in the browser.
                    </p>
                </motion.div>

                <motion.div
                    className="glass"
                    style={{ padding: '40px', borderRadius: '30px', position: 'relative' }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <h3 style={{ marginBottom: '20px' }}>Technical Skills</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        {['React', 'Three.js', 'Node.js', 'TypeScript', 'Web-GL', 'Python'].map((skill, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '6px', height: '6px', background: 'var(--accent-color)', borderRadius: '50%' }}></div>
                                <span>{skill}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
