import React from 'react';
import { Tag } from 'lucide-react';

interface SkillsPanelProps {
    skills: string[];
}

export const SkillsPanel: React.FC<SkillsPanelProps> = ({ skills }) => {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-full">
            <div className="flex items-center gap-2 mb-4">
                <Tag className="w-5 h-5 text-primary-500" />
                <h2 className="text-xl font-bold text-slate-800">Identified Skills</h2>
            </div>
            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <span
                        key={index}
                        className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium border border-primary-100 hover:bg-primary-100 transition-colors"
                    >
                        {skill}
                    </span>
                ))}
                {skills.length === 0 && <p className="text-slate-400 text-sm">No skills detected.</p>}
            </div>
        </div>
    );
};
