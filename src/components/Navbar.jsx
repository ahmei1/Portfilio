import React, { useState } from "react";
import { NAV_LINKS } from "../constants";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-neutral-900/50 backdrop-blur-md border-b border-neutral-800">
            <div className="container mx-auto flex justify-between items-center py-4 px-6">
                <a href="#" className="text-2xl font-bold text-white tracking-widest">
                    AHMED.A
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8">
                    {NAV_LINKS.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            className="text-sm font-medium text-neutral-300 hover:text-white transition-colors duration-300 relative group"
                        >
                            {link.label}
                            <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? "✖" : "☰"}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden bg-neutral-900 overflow-hidden border-t border-neutral-800"
                    >
                        <div className="flex flex-col items-center py-6 gap-6">
                            {NAV_LINKS.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className="text-lg text-neutral-300 hover:text-cyan-400"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
