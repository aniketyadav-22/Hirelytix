import React from 'react';
import { Briefcase, Building } from 'lucide-react';
import type { JobMatch } from '../types';

interface JobMatchesPanelProps {
    matches: JobMatch[];
}

export const JobMatchesPanel: React.FC<JobMatchesPanelProps> = ({ matches }) => {
    // Sort matches by score descending
    const sortedMatches = [...matches].sort((a, b) => b.match_score - a.match_score);

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-full">
            <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-secondary-500" />
                <h2 className="text-xl font-bold text-slate-800">Top Job Matches</h2>
            </div>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {sortedMatches.map((job, index) => (
                    <div key={index} className="flex flex-col gap-2 p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-semibold text-slate-900 group-hover:text-secondary-600 transition-colors">{job.job_title}</h3>
                                {job.company && (
                                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                                        <Building className="w-3 h-3" />
                                        <span>{job.company}</span>
                                    </div>
                                )}
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${job.match_score >= 80 ? 'bg-emerald-100 text-emerald-700' :
                                job.match_score >= 50 ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'
                                }`}>
                                {Math.round(job.match_score)}%
                            </span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1 overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-1000 ease-out ${job.match_score >= 80 ? 'bg-emerald-500' :
                                    job.match_score >= 50 ? 'bg-yellow-500' :
                                        'bg-red-500'
                                    }`}
                                style={{ width: `${job.match_score}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
                {matches.length === 0 && <p className="text-slate-400 text-sm">No job matches found.</p>}
            </div>
        </div>
    );
};
