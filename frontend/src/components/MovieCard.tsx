import React from 'react';
import type { MovieRecommendation } from '../api';

interface Props {
  movie: MovieRecommendation;
}

const MovieCard: React.FC<Props> = ({ movie }) => {
  return (
    <div className="glass-card movie-card">
      <h3>{movie.title}</h3>
      <div className="movie-meta">{movie.genres}</div>
      <p className="movie-desc">{movie.overview}</p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="similarity-badge">
          {Math.round(movie.similarity * 100)}% Match
        </span>
        <span style={{ fontSize: '0.8rem', color: '#888' }}>
          Dir: {movie.director.split(',')[0]}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;
