import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ResumeUploadProps {
    onUpload: (file: File) => Promise<void>;
    isLoading: boolean;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({ onUpload, isLoading }) => {
    const [isDragActive, setIsDragActive] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragActive(true);
        } else if (e.type === 'dragleave') {
            setIsDragActive(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type === 'application/pdf') {
                setFileName(file.name);
                onUpload(file);
            } else {
                alert('Please upload a PDF file.');
            }
        }
    }, [onUpload]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type === 'application/pdf') {
                setFileName(file.name);
                onUpload(file);
            } else {
                alert('Please upload a PDF file.');
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-xl mx-auto text-center"
            >
                <h1 className="text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">
                    Unlock Your Career Potential
                </h1>
                <p className="text-slate-500 mb-8 text-lg">
                    Upload your resume and let our AI analyze your skills and match you with dream jobs.
                </p>

                <div
                    className={`relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 ${isDragActive
                            ? 'border-primary-500 bg-primary-50 scale-105 shadow-lg'
                            : 'border-slate-300 hover:border-primary-300 hover:bg-slate-50'
                        }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <input
                        type="file"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleChange}
                        accept=".pdf"
                        disabled={isLoading}
                    />

                    <div className="flex flex-col items-center gap-4">
                        <AnimatePresence mode="wait">
                            {isLoading ? (
                                <motion.div
                                    key="loading"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <Loader2 className="w-16 h-16 text-primary-500 animate-spin" />
                                    <p className="mt-4 text-primary-600 font-medium animate-pulse">Analyzing your resume...</p>
                                </motion.div>
                            ) : fileName ? (
                                <motion.div
                                    key="file"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white p-4 rounded-lg shadow-sm w-full border border-slate-100"
                                >
                                    <div className="flex items-center gap-3 justify-center text-primary-600">
                                        <FileText className="w-8 h-8" />
                                        <span className="font-semibold text-lg truncate max-w-[200px]">{fileName}</span>
                                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                                    </div>
                                    <p className="text-xs text-slate-400 mt-2">Uploading for analysis...</p>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="idle"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <UploadCloud className="w-10 h-10 text-primary-600" />
                                    </div>
                                    <p className="text-lg font-medium text-slate-700">
                                        Drag & drop your resume here
                                    </p>
                                    <p className="text-sm text-slate-400 mt-1 mb-4">
                                        PDF files only, up to 10MB
                                    </p>
                                    <button className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium transition-colors shadow-sm hover:shadow-md">
                                        Select File
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Footers or hints */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                    {[
                        { title: 'Smart Extractor', desc: 'Identify key skills instantly' },
                        { title: 'Job Matcher', desc: 'Find roles that fit you best' },
                        { title: 'AI Feedback', desc: 'Get actionable improvements' }
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                            <h3 className="font-semibold text-slate-800 text-sm">{item.title}</h3>
                            <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};
