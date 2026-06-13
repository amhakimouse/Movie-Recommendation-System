import React, { useState, useEffect, useRef } from 'react';
import { searchMovies } from '../api';

interface Props {
  onSelectMovie: (title: string) => void;
}

const SearchBar: React.FC<Props> = ({ onSelectMovie }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length > 2) {
        const results = await searchMovies(query);
        setSuggestions(results);
      } else {
        setSuggestions([]);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchSuggestions();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (title: string) => {
    setQuery(title);
    setSuggestions([]);
    setIsFocused(false);
    onSelectMovie(title);
  };

  return (
    <div className="search-container" ref={wrapperRef}>
      <input
        type="text"
        className="search-input"
        placeholder="Search for a movie you like..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
      />
      {isFocused && suggestions.length > 0 && (
        <div className="suggestions-dropdown">
          {suggestions.map((s, idx) => (
            <div 
              key={idx} 
              className="suggestion-item"
              onClick={() => handleSelect(s)}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
