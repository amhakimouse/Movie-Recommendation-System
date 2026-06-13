import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';
import '@testing-library/jest-dom';

describe('App Component', () => {
  it('renders the header correctly', () => {
    render(<App />);
    expect(screen.getByText('CineMatch')).toBeInTheDocument();
    expect(screen.getByText('AI-Powered Movie Recommendations')).toBeInTheDocument();
  });
});
