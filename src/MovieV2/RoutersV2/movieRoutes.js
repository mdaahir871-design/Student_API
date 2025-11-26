const express = require('express');

const { getAllMovies, getSingleMovie, getMovieDetails, getMovieFunFact,createMovie, updateMovie, deleteMovie } = require('../ControllersV2/movieController');



const router = express.Router();

// GET | localhost:3001/api/V2/movies
router.get('/', getAllMovies);

// GET | localhost:3001/api/V2/movies/7192809
router.get('/:id',getSingleMovie);  

// GET | localhost:3001/api/V2/movies/details/7192809
router.get('/:id/details', getMovieDetails);

// GET | localhost:3001/api/V2/movies/funfact/7192809
router.get('/:id/funfact', getMovieFunFact);

// POST | localhost:3001/api/V2/movies
router.post('/', createMovie);

// PUT | localhost:3001/api/V2/movies/7192809
router.put('/:id', updateMovie);

// DELETE | localhost:3001/api/V2/movies/7192809
router.delete('/:id', deleteMovie);

module.exports = router;
