const {getAllObjects, getObjectById, addObject, updateObjectById, deleteObjectById} = require('../dataV2/MovieData');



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
    createMovie,
    updateMovie,
    deleteMovie
};
