const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export interface MovieRecommendation {
    title: string;
    genres: string;
    director: string;
    cast: string;
    overview: string;
    similarity: number;
}

export const searchMovies = async (query: string): Promise<string[]> => {
    if (!query) return [];
    try {
        const response = await fetch(`${API_BASE_URL}/movies/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) return [];
        const data = await response.json();
        return data.matches || [];
    } catch (err) {
        console.error("Error searching movies:", err);
        return [];
    }
};

export const getRecommendations = async (title: string, limit: number = 10): Promise<MovieRecommendation[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/movies/recommend?title=${encodeURIComponent(title)}&limit=${limit}`);
        if (!response.ok) {
            throw new Error('Failed to fetch recommendations');
        }
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("Error fetching recommendations:", err);
        throw err;
    }
};
