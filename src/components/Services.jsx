import React from "react";
import { SERVICES } from "../constants";
import { motion } from "framer-motion";

const Services = () => {
    return (
        <section id="services" className="py-20 bg-neutral-950 text-white">
            <div className="container mx-auto px-6 max-w-6xl text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}

                    className="text-3xl md:text-4xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
                >
                    My Services
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}

                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-neutral-900 rounded-2xl border border-neutral-800 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300"
                        >
                            <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
                            <p className="text-neutral-400 text-sm leading-relaxed">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
