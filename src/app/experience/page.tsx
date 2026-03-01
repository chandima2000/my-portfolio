'use client'

import { motion } from 'framer-motion';
import ExperienceSection from '../components/ExperienceSection';
import { fadeInUp, staggerContainer } from '@/utils/animations';

export default function ExperiencePage() {
    return (
        <main className="pt-20">
            <motion.div
                className="py-12 bg-primary/5 text-center"
                initial="initial"
                animate="animate"
                variants={staggerContainer}
            >
                <div className="container max-w-7xl mx-auto px-4">
                    <motion.h1
                        className="text-4xl md:text-6xl font-bold mb-4"
                        variants={fadeInUp}
                    >
                        Professional <span className="text-primary tracking-tighter italic">Timeline</span>
                    </motion.h1>
                    <motion.p
                        className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg"
                        variants={fadeInUp}
                    >
                        A comprehensive record of my software engineering career, R&D initiatives, and AI-native implementations.
                    </motion.p>
                </div>
            </motion.div>

            <ExperienceSection />

            <section className="py-20 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                <div className="container max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-6">Want to discuss a specific project?</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        I&apos;m always open to discussing technical architecture, BMAD methodology, or potential collaborations.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                    >
                        Get In Touch
                    </a>
                </div>
            </section>
        </main>
    );
}
