import pandas as pd
import difflib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import os

class MovieRecommender:
    def __init__(self, data_path='data/movies.csv'):
        self.data_path = data_path
        self.df = None
        self.movies = []
        self.feature_vectors = None
        self.vectorizer = TfidfVectorizer()
        self._load_data()

    def _load_data(self):
        if not os.path.exists(self.data_path):
            raise FileNotFoundError(f"Data file not found at {self.data_path}")
        
        self.df = pd.read_csv(self.data_path)
        
        # Selected features from notebook
        selected_features = ['genres', 'keywords', 'tagline', 'cast', 'director']
        for feature in selected_features:
            if feature in self.df.columns:
                self.df[feature] = self.df[feature].fillna('')
            else:
                self.df[feature] = ''

        # Combine text
        combined_data = self.df['genres'] + ' ' + self.df['keywords'] + ' ' + self.df['tagline'] + ' ' + self.df['cast'] + ' ' + self.df['director']
        
        # Fit vectorizer
        self.feature_vectors = self.vectorizer.fit_transform(combined_data)
        
        if 'title' in self.df.columns:
            self.movies = self.df['title'].dropna().tolist()

    def search_movies(self, query: str, limit: int = 5):
        if not query or not self.movies:
            return []
        matches = difflib.get_close_matches(query, self.movies, n=limit, cutoff=0.4)
        return matches

    def get_recommendations(self, title: str, limit: int = 10):
        matches = difflib.get_close_matches(title, self.movies, n=1, cutoff=0.5)
        if not matches:
            return [] # Movie not found
        
        close_match = matches[0]
        match_row = self.df[self.df['title'] == close_match]
        if match_row.empty:
            return []
            
        index_of_movie = match_row.index[0]
        
        # Compute similarity dynamically for this specific movie against all others
        movie_vector = self.feature_vectors[index_of_movie]
        similarity_scores = cosine_similarity(movie_vector, self.feature_vectors).flatten()
        
        # Enumerate and sort
        similarity_score_list = list(enumerate(similarity_scores))
        sorted_similar_movies = sorted(similarity_score_list, key=lambda x: x[1], reverse=True)
        
        recommendations = []
        # skip the first one since it's the movie itself
        for movie in sorted_similar_movies[1:limit+1]:
            idx = movie[0]
            # Build a rich object
            rec_row = self.df.iloc[idx]
            recommendations.append({
                "title": rec_row.get("title", "Unknown"),
                "genres": rec_row.get("genres", ""),
                "director": rec_row.get("director", ""),
                "cast": rec_row.get("cast", ""),
                "overview": rec_row.get("overview", ""),
                "similarity": float(movie[1])
            })
            
        return recommendations
