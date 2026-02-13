import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResumeUpload } from '../components/ResumeUpload';
import { SkillsPanel } from '../components/SkillsPanel';
import { JobMatchesPanel } from '../components/JobMatchesPanel';
import { FeedbackPanel } from '../components/FeedbackPanel';
import { uploadResume } from '../api/client';
import type { PipelineResult } from '../types';
import { CheckCircle2, RotateCcw } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const [result, setResult] = useState<PipelineResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleUpload = async (file: File) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await uploadResume(file);
            setResult(data);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Failed to upload resume');
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setResult(null);
        setError(null);
    };

    return (
        <div className="container mx-auto px-4 max-w-7xl py-10">
            <AnimatePresence mode="wait">
                {!result ? (
                    <motion.div
                        key="upload"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex flex-col items-center justify-center min-h-[500px]"
                    >
                        <ResumeUpload onUpload={handleUpload} isLoading={isLoading} />
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-6 text-red-600 bg-red-50 px-6 py-3 rounded-xl border border-red-100 flex items-center justify-center shadow-sm"
                            >
                                {error}
                            </motion.div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="dashboard"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="pb-10"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                                    Analysis Complete <CheckCircle2 className="text-emerald-500 w-8 h-8" />
                                </h1>
                                <p className="text-slate-500 mt-1 text-lg">Here is what our AI found in your resume.</p>
                            </div>
                            <button
                                onClick={handleReset}
                                className="flex items-center gap-2 text-slate-600 hover:text-primary-600 px-5 py-2.5 rounded-full hover:bg-white bg-slate-100/50 hover:shadow-sm border border-transparent hover:border-slate-200 transition-all font-medium"
                            >
                                <RotateCcw className="w-4 h-4" />
                                Analyze Another
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
                            <div className="md:col-span-2 lg:col-span-1 h-full">
                                <SkillsPanel skills={result.skills} />
                            </div>
                            <div className="md:col-span-1 lg:col-span-1 h-full">
                                <JobMatchesPanel matches={result.job_matches} />
                            </div>
                            <div className="md:col-span-1 lg:col-span-1 h-full">
                                <FeedbackPanel feedback={result.feedback} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
