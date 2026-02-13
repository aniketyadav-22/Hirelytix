import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Cpu, Search, CheckCircle } from 'lucide-react';

export const HowItWorks: React.FC = () => {
    const steps = [
        {
            icon: <Upload className="w-6 h-6" />,
            title: "Upload Resume",
            desc: "Drag and drop your PDF resume. We handle the rest securely."
        },
        {
            icon: <Cpu className="w-6 h-6" />,
            title: "AI Analysis",
            desc: "Our AI engines parse and analyze your skills and experience."
        },
        {
            icon: <Search className="w-6 h-6" />,
            title: "Job Matching",
            desc: "We match your profile against thousands of active job listings."
        },
        {
            icon: <CheckCircle className="w-6 h-6" />,
            title: "Get Hired",
            desc: "Apply with confidence and track your application success."
        }
    ];

    return (
        <div className="py-20 container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-20">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">How Hirelytix Works</h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    A simple, transparent process designed to get you hired faster.
                </p>
            </div>

            <div className="relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-[2.5rem] left-0 right-0 h-1 bg-slate-100 -z-10"></div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-white md:bg-transparent p-6 rounded-2xl md:p-0"
                        >
                            <div className="w-20 h-20 mx-auto bg-white border-4 border-slate-50 text-primary-600 rounded-full flex items-center justify-center shadow-lg mb-6 text-xl font-bold">
                                {idx + 1}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};
