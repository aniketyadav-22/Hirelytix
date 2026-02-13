import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Database, Brain, ArrowRight } from 'lucide-react';

export const Features: React.FC = () => {
    const features = [
        {
            icon: <Zap className="w-6 h-6 text-yellow-500" />,
            title: "Instant Resume Parsing",
            description: "Extract skills, experience, and education in milliseconds with high accuracy using advanced OCR and NLP."
        },
        {
            icon: <Brain className="w-6 h-6 text-purple-500" />,
            title: "AI Analysis",
            description: "Get detailed, actionable feedback on your resume structure, content, and ATS compatibility."
        },
        {
            icon: <Database className="w-6 h-6 text-blue-500" />,
            title: "Smart Job Matching",
            description: "Automatically find roles that match your skill set perfectly using vector similarity search."
        }
    ];

    return (
        <div className="py-20 container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
                <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm">Features</span>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-6">Powerful Tools for Your Career</h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                    Built with cutting-edge AI to give you the competitive edge in your job search.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, idx) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                    >
                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                        <p className="text-slate-600 leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 bg-slate-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-4">Ready to optimize your resume?</h2>
                    <p className="text-slate-300 mb-8 max-w-xl mx-auto">Join thousands of job seekers who secured their dream roles with Hirelytix.</p>
                    <a href="/signup" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition-colors">
                        Get Started Now <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </div>
    );
};
