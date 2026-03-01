'use client'

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/utils/animations';
import { HiOutlineLightBulb, HiOutlineCode, HiOutlineClipboardCheck, HiOutlineShieldCheck } from 'react-icons/hi';

const steps = [
    {
        title: "Solutioning",
        description: "Transforming ambiguous business problems into structured system designs via PRD creation and architectural decision-making.",
        icon: HiOutlineLightBulb,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
    },
    {
        title: "AI-Native Development",
        description: "Accelerating the engineering lifecycle using advanced agentic tools, ensuring high-precision implementation of complex logic.",
        icon: HiOutlineCode,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        title: "Adversarial Review",
        description: "Challenging every logic gate and security protocol using AI-subagents to identify vulnerabilities before they reach production.",
        icon: HiOutlineShieldCheck,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
    },
    {
        title: "Automated Validation",
        description: "Leveraging browser-based subagents and automated test suites to ensure 95%+ accuracy in end-to-end user flows.",
        icon: HiOutlineClipboardCheck,
        color: "text-green-500",
        bg: "bg-green-500/10",
    },
];

export default function MethodologySection() {
    return (
        <section className="py-20 relative overflow-hidden">
            <div className="container max-w-7xl mx-auto px-4">
                <motion.div
                    className="text-center mb-16"
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    <motion.h2
                        className="text-3xl md:text-4xl font-bold mb-6 tracking-tight text-gray-800 dark:text-gray-100"
                        variants={fadeInUp}
                    >
                        My Engineering <span className="text-primary italic">Process</span>
                    </motion.h2>
                    <motion.p
                        className="text-gray-600 dark:text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed"
                        variants={fadeInUp}
                    >
                        I deliver high-integrity software by following a disciplined workflow.
                        My approach bridges the gap between complex requirements and production-ready systems
                        through a verified, four-stage methodology.
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div
                                key={step.title}
                                className="relative group p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm hover:border-primary/50 transition-colors"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className={`w-14 h-14 rounded-xl ${step.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <Icon className={`text-3xl ${step.color}`} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>

                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                                        <div className="w-8 h-[2px] bg-gradient-to-r from-primary/30 to-transparent" />
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
