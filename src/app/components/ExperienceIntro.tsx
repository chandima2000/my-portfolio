'use client'

import { motion } from 'framer-motion';
import Link from 'next/link';
import { fadeInUp, staggerContainer } from '@/utils/animations';
import { HiOutlineBriefcase } from 'react-icons/hi';

export default function ExperienceIntro() {
    return (
        <section className="py-20 bg-gray-50/30 dark:bg-gray-950/30">
            <div className="container max-w-7xl mx-auto px-4">
                <motion.div
                    className="max-w-4xl mx-auto text-center"
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    <motion.div
                        className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 text-primary mb-6"
                        variants={fadeInUp}
                    >
                        <HiOutlineBriefcase className="text-3xl" />
                    </motion.div>

                    <motion.h2 className="text-3xl md:text-5xl font-bold mb-6" variants={fadeInUp}>
                        Professional <span className="text-primary">Experience</span>
                    </motion.h2>

                    <motion.p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed" variants={fadeInUp}>
<<<<<<< HEAD
                        Currently an <span className="text-primary font-bold">AI Engineer at ClinicRoom AI</span>, an Australian health-tech startup. I build LLM products for doctors, from architecture and AI pipelines to cloud deployment and web and mobile apps, using the BMAD methodology.
=======
                        Currently focused on AI-Native Project Leadership and R&D at <span className="text-primary font-bold">BISTEC Global Services</span>. I specialize in transforming complex business requirements into high-precision, production-ready AI systems using the BMAD methodology.
>>>>>>> 811ebcbd7d0af1eb690c57cffbf004d253a5cb22
                    </motion.p>

                    <motion.div className="flex flex-wrap justify-center gap-4" variants={fadeInUp}>
                        <Link
                            href="/experience"
                            className="px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                        >
                            Explore My Full Journey
                        </Link>
                        <Link
                            href="/projects"
                            className="px-8 py-4 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-white font-bold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-700 transition-all"
                        >
                            View All Projects
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
