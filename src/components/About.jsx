import React from "react";
import { ABOUT_CONTENT, SKILLS } from "../constants";
import { motion } from "framer-motion";

const About = () => {
    return (
        <section id="about" className="py-20 bg-neutral-900 text-white">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="grid md:grid-cols-2 gap-12 items-center"
                >
                    {/* Text Content */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 border-l-4 border-cyan-400 pl-4">
                            {ABOUT_CONTENT.title}
                        </h2>
                        <p className="text-neutral-400 leading-relaxed text-lg mb-6">
                            {ABOUT_CONTENT.text}
                        </p>
                    </div>

                    {/* Skills Grid */}
                    <div className="bg-neutral-800/50 p-8 rounded-2xl border border-neutral-700 hover:border-cyan-500/30 transition-colors duration-500">
                        <h3 className="text-xl font-semibold mb-6 text-center text-cyan-400">Tech Stack</h3>
                        <div className="flex flex-wrap justify-center gap-4">
                            {SKILLS.map((skill, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.1 }}
                                    className="flex flex-col items-center p-4 bg-neutral-800 rounded-xl shadow-md border border-neutral-700 min-w-[100px]"
                                >
                                    <span className="text-3xl mb-2">{skill.icon}</span>
                                    <span className="text-sm font-light text-neutral-300">{skill.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
