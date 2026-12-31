'use client'

import { motion } from 'framer-motion';
<<<<<<< HEAD
import { FaExternalLinkAlt } from 'react-icons/fa';
import { workExperiences } from '@/contents/work-experience';
import { featuredProjects } from '@/contents/featured-projects';
import { Project, WorkExperience } from '@/types';
import FeaturedProjectCard from './FeaturedProjectCard';

function ExperienceDetails({ exp }: { exp: WorkExperience }) {
    return (
        <>
            <div className="mb-6">
                <span className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold rounded-full mb-4 inline-block">
                    {exp.period}
                </span>
                <h3 className="text-3xl font-bold mb-1">{exp.role}</h3>
                <p className="text-xl text-gray-600 dark:text-gray-400 font-medium mb-4">
                    {exp.company} • {exp.location}
                </p>
                {exp.previousRoles && exp.previousRoles.length > 0 && (
                    <ul className="mb-4 space-y-1">
                        {exp.previousRoles.map((prev) => (
                            <li key={prev.role} className="text-gray-500 dark:text-gray-400">
                                Previously <span className="font-semibold">{prev.role}</span> · {prev.period}
                            </li>
                        ))}
                    </ul>
                )}
                {exp.note && (
                    <p className="text-gray-500 dark:text-gray-400 mb-4">{exp.note}</p>
                )}
                {exp.links && exp.links.length > 0 && (
                    <div className="flex flex-wrap gap-4">
                        {exp.links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                            >
                                <FaExternalLinkAlt className="h-3.5 w-3.5" />
                                {link.label}
                            </a>
                        ))}
                    </div>
                )}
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
        </>
    );
}

function DeepDiveLabel() {
    return (
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 ml-2">
            Deep Dive from this Role:
        </p>
    );
}

=======
import { workExperiences } from '@/contents/work-experience';
import { featuredProjects } from '@/contents/featured-projects';
import FeaturedProjectCard from './FeaturedProjectCard';

>>>>>>> 811ebcbd7d0af1eb690c57cffbf004d253a5cb22
export default function ExperienceSection() {
    return (
        <section id="experience" className="py-24 bg-gray-50/50 dark:bg-gray-950/50">
            <div className="container max-w-6xl mx-auto px-4">

                <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-4 md:ml-0 pl-8 md:pl-0">
<<<<<<< HEAD
                    {workExperiences.map((exp, index) => {
                        const projects = (exp.projectIds ?? [])
                            .map((projId) => featuredProjects.find((p) => p.id === projId))
                            .filter((p): p is Project => Boolean(p));
                        const sideBySide = projects.length <= 2;

                        return (
                            <div key={exp.id} className="relative mb-24">
                                {/* Timeline Dot */}
                                <div className="absolute -left-[3.1rem] md:left-1/2 md:-ml-3 w-6 h-6 rounded-full bg-primary border-4 border-white dark:border-gray-950 z-10" />

                                {sideBySide ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                                        <motion.div
                                            className={`md:pr-12 ${index % 2 === 0 ? 'md:order-1' : 'md:order-2 md:pl-12 md:pr-0'}`}
                                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                        >
                                            <ExperienceDetails exp={exp} />
                                        </motion.div>

                                        <div className={index % 2 === 0 ? 'md:order-2' : 'md:order-1'}>
                                            {projects.length > 0 && <DeepDiveLabel />}
                                            <div className="space-y-12">
                                                {projects.map((project) => (
                                                    <FeaturedProjectCard key={project.id} project={project} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <motion.div
                                            className="max-w-4xl mb-12"
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                        >
                                            <ExperienceDetails exp={exp} />
                                        </motion.div>

                                        <DeepDiveLabel />
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                            {projects.map((project) => (
                                                <FeaturedProjectCard key={project.id} project={project} />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
=======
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
>>>>>>> 811ebcbd7d0af1eb690c57cffbf004d253a5cb22
                </div>
            </div>
        </section>
    );
}
