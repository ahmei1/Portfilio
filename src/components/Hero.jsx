import React from "react";
import { HERO_CONTENT } from "../constants";
import { motion } from "framer-motion";
import profilePic from "../assets/profile.jpg";

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex flex-wrap items-center justify-center px-6 overflow-hidden pt-20">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full -z-10">
                <div className="absolute top-[20%] left-[20%] w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 max-w-6xl">

                {/* Text Content */}
                <motion.div
                    className="w-full md:w-1/2 text-center md:text-left"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <motion.h2
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                        className="text-xl md:text-2xl font-light text-cyan-400 mb-4 tracking-wide"
                    >
                        {HERO_CONTENT.greeting}
                    </motion.h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        {HERO_CONTENT.role}
                    </h1>
                    <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                        {HERO_CONTENT.description}
                    </p>

                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300"
                    >
                        {HERO_CONTENT.cta}
                    </motion.a>
                </motion.div>

                {/* Profile Image */}
                <motion.div
                    className="w-full md:w-1/2 flex justify-center md:justify-end"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>

                        <img
                            src={profilePic}
                            alt="Ahmed"
                            className="relative w-full h-full object-cover rounded-full border-4 border-neutral-800 shadow-2xl z-10"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
