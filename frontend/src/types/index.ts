export interface JobMatch {
    job_title: string;
    match_score: number;
    company?: string;
    location?: string;
}

export interface PipelineResult {
    skills: string[];
    job_matches: JobMatch[];
    feedback: string[];
}
