import React, { useState } from "react";
import { CONTACT_INFO } from "../constants";
import { motion } from "framer-motion";
import githubLogo from "../assets/github.png";
import linkedinLogo from "../assets/linkedin.png";

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-neutral-950 text-white relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
                    <p className="text-neutral-400 mb-12 text-lg">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-16">
                        {/* Email Item */}
                        <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-3 bg-neutral-900 px-6 py-4 rounded-xl border border-neutral-800 hover:border-cyan-500 transition-colors group">
                            <span className="text-2xl">✉️</span>
                            <span className="text-neutral-300 group-hover:text-white">{CONTACT_INFO.email}</span>
                        </a>

                        {/* Socials */}
                        <div className="flex gap-6">
                            <a href={CONTACT_INFO.socials.github} target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform duration-300">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                                    <img src={githubLogo} alt="GitHub" className="w-6 h-6 object-contain" />
                                </div>
                            </a>
                            <a href={CONTACT_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform duration-300">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                                    <img src={linkedinLogo} alt="LinkedIn" className="w-6 h-6 object-contain" />
                                </div>
                            </a>
                        </div>
                    </div>

                    <p className="text-neutral-600 text-sm mt-20">
                        © {new Date().getFullYear()} Ahmed. All rights reserved.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
