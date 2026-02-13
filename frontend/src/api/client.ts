import axios from 'axios';
import type { PipelineResult } from '../types';

const API_URL = 'http://localhost:8000/api';

export const api = axios.create({
    baseURL: API_URL,
});

export const uploadResume = async (file: File): Promise<PipelineResult> => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await api.post('/resume/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        // The backend returns { message: "...", data: result } 
        return response.data.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            throw new Error(error.response.data.detail || 'Upload failed');
        }
        throw error;
    }
};
