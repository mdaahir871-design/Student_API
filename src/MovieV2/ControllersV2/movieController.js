    
const {getAllObjects, getObjectById, getObjectDetailsById, getObjectFunFactById , addObject, updateObjectById, deleteObjectById} = require('../dataV2/MovieData');



// GET all ovies
const getAllMovies = async (req, res) => {
    try {

    

        const movies = await getAllObjects();
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, error: "Something went wrong" });
    }
};

// GET single movie
const getSingleMovie = async (req, res) => {
    try {

        const movie = await getObjectById(req.params.id);
        res.status(200).json({ success: true, data: movie });
    } catch (error) {
        res.status(500).json({ success: false, error: "Something went wrong" });
    }
};

// GET movie details by id
const getMovieDetails = async (req, res) => {
    try {
        const movieDetails = await getObjectDetailsById(req.params.id);
        if (movieDetails) {
            res.status(200).json({ success: true, data: movieDetails });
        } else {
            res.status(404).json({ success: false, error: "Movie not found" });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: "Something went wrong" });
    }
};

// GET movie fun fact by id
const getMovieFunFact = async (req, res) => {
    try {
        const movieFunFact = await getObjectFunFactById(req.params.id);
        if (movieFunFact) {
            res.status(200).json({ success: true, data: movieFunFact });
        } else {
            res.status(404).json({ success: false, error: "Movie not found" });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: "Something went wrong" });
    }
};

// POST create movie
const createMovie = async (req, res) => {
    try {
        const { title, year, genre } = req.body;

        const newMovie = await addObject({ title, year, genre });

        res.status(201).json({ success: true, data: newMovie });
    } catch (error) {
        res.status(500).json({ success: false, error: "Something went wrong" });
    }
};

// PUT update movie
const updateMovie = async (req, res) => {
    try {
        const id = req.params.id;
        const { title, year, genre } = req.body;

        const updatedMovie = await updateObjectById(id, { title, year, genre });

        res.status(200).json({ success: true, data: updatedMovie });
    } catch (error) {
        res.status(500).json({ success: false, error: "Something went wrong" });
    }
};

// DELETE movie
const deleteMovie = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await deleteObjectById(id);

        
        if (deleted) {
            res.status(200).json({ success: true, message: "Movie deleted successfully" });
        } else {
            res.status(404).json({ success: false, message: "Movie not found" });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: "Something went wrong" });
    }
};

module.exports = {
    getAllMovies,
    getSingleMovie,
    getMovieDetails,
    getMovieFunFact,
    createMovie,
    updateMovie,
    deleteMovie
};
