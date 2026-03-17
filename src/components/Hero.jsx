import React from 'react';
import Scene from '../canvas/Scene';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';

const Hero = () => {
    return (
        <section className="hero-container">
            <div className="canvas-container">
                <Scene />
            </div>

            <motion.div
                className="hero-content"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <h1 className="hero-title">
                    Hi, I'm <br />
                    <span className="gradient-text">
                        <Typewriter
                            options={{
                                strings: [
                                    'Anuj Vashishth',
                                    'Web Developer',
                                    '3D Designer',
                                    'UI/UX Expert'
                                ],
                                autoStart: true,
                                loop: true,
                                deleteSpeed: 50,
                                delay: 80,
                            }}
                        />
                    </span>
                </h1>
                <p className="hero-subtitle">
                    Crafting immersive digital experiences with code and creativity.
                    Specializing in React, 3D Web, and Modern UI/UX.
                </p>
                <div className="hero-btns">
                    <a href="#projects" className="btn btn-primary">View Projects</a>
                    <a href="#contact" className="btn btn-outline">Contact Me</a>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
