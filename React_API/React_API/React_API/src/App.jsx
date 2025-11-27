import Movies from './Komponent/Movies.jsx'; 
import MoviesCards from './Komponent/MoviesCards.jsx'; // fixed import name and path
import { useState } from 'react';
import { useEffect } from 'react';

function App() {
  const [movies, setMovies] = useState([]);

  async function fetchData() {
    try {
      const response = await fetch('http://localhost:3000/api/V2/movies/', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      })
      const data = await response.json();
      console.log(data);
      let i = 0;
      data.data.forEach(movie => {
        console.log("Movie " + i++);
        console.log(data.data);
      });
      return data.data;
    } catch (error) {
      console.error('Error fetching data:', error);
      return [];
    }
  }
  useEffect(() => {
    fetchData().then(moviesData => {
      setMovies(moviesData);
    });
  }, []);

  return (
    <div>
      <h1>Movies List</h1>
      {movies.length > 0 ? (
        movies.map(movie => <MoviesCards key={movie.id} movie={movie} />)
      ) : (
        <p>Loading movies...</p>
        
      )}
    </div>
  );
}

export default App;

