'use client'

import { motion } from 'framer-motion';
import { workExperiences } from '@/contents/work-experience';
import { featuredProjects } from '@/contents/featured-projects';
import { fadeInUp, staggerContainer } from '@/utils/animations';
import FeaturedProjectCard from './FeaturedProjectCard';

export default function ExperienceSection() {
    return (
        <section id="experience" className="py-24 bg-gray-50/50 dark:bg-gray-950/50">
            <div className="container max-w-6xl mx-auto px-4">
                <motion.div
                    className="text-center mb-16"
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    <motion.h2 className="text-4xl md:text-5xl font-bold mb-4" variants={fadeInUp}>
                        Professional <span className="text-primary">Journey</span>
                    </motion.h2>
                    <motion.p className="text-gray-600 dark:text-gray-400" variants={fadeInUp}>
                        A timeline of my growth as a Software Engineer and AI specialist.
                    </motion.p>
                </motion.div>

                <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-4 md:ml-0 pl-8 md:pl-0">
                    {workExperiences.map((exp, index) => (
                        <div key={exp.id} className="relative mb-24">
                            {/* Timeline Dot */}
                            <div className="absolute -left-[3.1rem] md:left-1/2 md:-ml-3 w-6 h-6 rounded-full bg-primary border-4 border-white dark:border-gray-950 z-10" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                                {/* Left Side: Experience Details */}
                                <motion.div
                                    className={`md:pr-12 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2 md:pl-12 md:pr-0'}`}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="mb-6">
                                        <span className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold rounded-full mb-4 inline-block">
                                            {exp.period}
                                        </span>
                                        <h3 className="text-3xl font-bold mb-1">{exp.role}</h3>
                                        <p className="text-xl text-gray-600 dark:text-gray-400 font-medium mb-4">
                                            {exp.company} • {exp.location}
                                        </p>
                                    </div>

                                    <ul className="space-y-4 mb-8">
                                        {exp.description.map((point, pIndex) => (
                                            <li key={pIndex} className="flex items-start text-gray-600 dark:text-gray-400">
                                                <span className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-2">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-semibold uppercase tracking-wider text-gray-500"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Right Side: Associated Deep-Dive Project */}
                                <div className={`space-y-12 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                                    {exp.projectIds && exp.projectIds.map(projId => {
                                        const project = featuredProjects.find(p => p.id === projId);
                                        if (!project) return null;
                                        return (
                                            <div key={projId} className="relative">
                                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 ml-2">
                                                    Deep Dive from this Role:
                                                </p>
                                                <FeaturedProjectCard project={project} />
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
