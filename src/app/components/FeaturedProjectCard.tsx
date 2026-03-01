'use client'

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt, FaDatabase } from 'react-icons/fa';
import { Project } from '@/types';
import { cardHoverSmall, fadeInUp } from '@/utils/animations';

interface FeaturedProjectCardProps {
    project: Project;
}

export default function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
    return (
        <motion.div
            className="group bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-xl p-8 lg:p-12"
            variants={fadeInUp}
            {...cardHoverSmall}
        >
            <div className="flex flex-col justify-between h-full">
                <div>
                    <div className="flex justify-between items-start mb-6">
                        <h3 className="text-3xl font-bold tracking-tight">{project.title}</h3>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
                        {project.description}
                    </p>

                    <div className="space-y-6 mb-8">
                        {project.problem && (
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-2">Challenge</h4>
                                <p className="text-gray-600 dark:text-gray-400">{project.problem}</p>
                            </div>
                        )}
                        {project.solution && (
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-2">R&D Strategy</h4>
                                <p className="text-gray-600 dark:text-gray-400">{project.solution}</p>
                            </div>
                        )}
                        {project.outcome && (
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-2">Innovation</h4>
                                <p className="text-gray-600 dark:text-gray-400">{project.outcome}</p>
                            </div>
                        )}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-800">
                    {project.technicalProof && (
                        <div className="flex items-center text-primary font-medium group/proof">
                            <FaDatabase className="mr-2" />
                            <span className="text-sm underline underline-offset-4 decoration-2">
                                Engineering Proof: {project.technicalProof}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
