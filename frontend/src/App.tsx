import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import MovieCard from './components/MovieCard'
import { getRecommendations, type MovieRecommendation } from './api'

function App() {
  const [recommendations, setRecommendations] = useState<MovieRecommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState('');

  const handleSelectMovie = async (title: string) => {
    setSelectedMovie(title);
    setLoading(true);
    setError('');
    
    try {
      const results = await getRecommendations(title, 12);
      setRecommendations(results);
    } catch (err) {
      setError('Could not find recommendations for this movie. Try another one.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>CineMatch</h1>
        <p>AI-Powered Movie Recommendations</p>
      </header>

      <main>
        <SearchBar onSelectMovie={handleSelectMovie} />

        {loading && <div className="loading">Analyzing movie features...</div>}
        
        {error && <div className="error-msg">{error}</div>}

        {!loading && !error && recommendations.length > 0 && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontWeight: 500 }}>
              Because you liked <span style={{ color: 'var(--accent)' }}>{selectedMovie}</span>
            </h2>
            <div className="recommendation-grid">
              {recommendations.map((movie, index) => (
                <MovieCard key={index} movie={movie} />
              ))}
            </div>
          </div>
        )}

        {!loading && !error && recommendations.length === 0 && selectedMovie === '' && (
          <div className="empty-state">
            Start by searching for a movie you enjoyed!
          </div>
        )}
      </main>

      <footer className="footer">
        <span>Created by</span>
        <svg height="24" width="24" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
        </svg>
        <a href="https://github.com/amhakimouse" target="_blank" rel="noopener noreferrer">Hakim</a>
      </footer>
    </div>
  )
}

export default App