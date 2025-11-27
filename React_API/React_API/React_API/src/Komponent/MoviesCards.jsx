import React from 'react';
import Movies from './Movies';




const MoviesCards = ({ movie }) => {
  return (
      <div className="movie-card">
        <img src={movie.imgLink} className="movie-img" />
      <h2>{movie.title}</h2>
      <h2>Title: {movie.movieTitle}</h2>
      <p>Year: {movie.releseYear}</p>
      <p>Genre: {movie.movieInfo.genre}</p>
      <p>Director: {movie.movieInfo.director}</p>
      <button className="btn">Read More</button>
    </div>
  );
};


export default MoviesCards;
