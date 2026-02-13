import React from 'react';
import { MessageSquareQuote } from 'lucide-react';

interface FeedbackPanelProps {
    feedback: string[];
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({ feedback }) => {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-full">
            <div className="flex items-center gap-2 mb-4">
                <MessageSquareQuote className="w-5 h-5 text-orange-500" />
                <h2 className="text-xl font-bold text-slate-800">Resume Feedback</h2>
            </div>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {feedback.map((item, index) => (
                    <div key={index} className="flex gap-3 text-sm text-slate-600 bg-orange-50/50 p-3 rounded-lg border border-orange-100/50">
                        <div className="min-w-[4px] bg-orange-300 rounded-full mt-1 mb-1 self-stretch"></div>
                        <span className="leading-relaxed">{item}</span>
                    </div>
                ))}
                {feedback.length === 0 && <p className="text-slate-400 text-sm">No feedback generated.</p>}
            </div>
        </div>
    );
};
