import React, { useState, useEffect } from 'react';
import MoviesCards from './MoviesCards';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/api/V2/movies')
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setMovies(data.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading movies...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={gridStyle}>
      {movies.map(movie => (
        console.log(movie),
        <MoviesCards key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

// Enkel grid styling
const gridStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '16px',
  padding: '16px'
  
  
};

export default Movies;
