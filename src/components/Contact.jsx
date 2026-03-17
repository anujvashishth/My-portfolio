import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" style={{ textAlign: 'center' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass"
                style={{ padding: '60px', maxWidth: '800px', margin: '0 auto' }}
            >
                <h2 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>
                    Let's Build Something Together
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '1.2rem' }}>
                    Currently looking for new opportunities and interesting projects to collaborate on.
                </p>

                <a href="mailto:hello@anuj.com" className="btn btn-primary" style={{ marginBottom: '40px' }}>
                    Get In Touch
                </a>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px' }}>
                    <a href="#" style={{ color: 'white', opacity: 0.7 }}><Linkedin size={24} /></a>
                    <a href="#" style={{ color: 'white', opacity: 0.7 }}><Twitter size={24} /></a>
                    <a href="#" style={{ color: 'white', opacity: 0.7 }}><Mail size={24} /></a>
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
