import React from "react";
import { PROJECTS } from "../constants";
import { motion } from "framer-motion";

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-neutral-900 text-white">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}

                    className="text-3xl md:text-4xl font-bold mb-16 text-center"
                >
                    Featured Projects
                </motion.h2>

                <div className="grid gap-12">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}

                            className={`flex flex-col ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center bg-neutral-800/30 p-6 rounded-2xl border border-neutral-700/50`}
                        >
                            {/* Image Placeholder containing text if no real image */}
                            <div className="w-full md:w-1/2 overflow-hidden rounded-xl">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Content */}
                            <div className="w-full md:w-1/2 space-y-4">
                                <h3 className="text-2xl font-bold text-cyan-400">{project.title}</h3>
                                <p className="text-neutral-400 leading-relaxed">{project.description}</p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech, idx) => (
                                        <span key={idx} className="bg-neutral-900 text-cyan-200 px-3 py-1 rounded-full text-xs font-medium border border-neutral-700">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-white border-b border-transparent hover:border-white transition-colors">
                                        Live Demo ↗
                                    </a>
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                                        GitHub ↗
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
