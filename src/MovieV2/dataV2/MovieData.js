

// Movie data
let movies = [
    { id: 1, title: 'Inception', year: 2010, genre: 'Sci-Fi' },
    { id: 2, title: 'The Dark Knight', year: 2008, genre: 'Action' },
    { id: 3, title: 'Interstellar', year: 2014, genre: 'Sci-Fi' },
    { id: 4, title: 'Pulp Fiction', year: 1994, genre: 'Crime' },
    { id: 5, title: 'The Matrix', year: 1999, genre: 'Sci-Fi' },
    { id: 6, title: 'Forrest Gump', year: 1994, genre: 'Drama' },
    { id: 7, title: 'The Lord of the Rings: The Return of the King', year: 2003, genre: 'Fantasy' },
    { id: 8, title: 'The Shawshank Redemption', year: 1994, genre: 'Drama' },
    { id: 9, title: 'Fight Club', year: 1999, genre: 'Drama' },
    { id: 10, title: 'The Godfather', year: 1972, genre: 'Crime' },
    { id: 11, title: 'The Avengers', year: 2012, genre: 'Action' },
    { id: 12, title: 'Gladiator', year: 2000, genre: 'Action' },

];

// Get all movies
const getAllObjects = () => {
    return [...movies];
};

// Add movie
const addObject = (movie) => {
    const id = movies.length ? movies[movies.length - 1].id + 1 : 1;
    const newMovie = { id, ...movie };
    movies.push(newMovie);
    return newMovie;
};

// Get movie by id
const getObjectById = (id) => {
    id = parseInt(id);
    if (isNaN(id)) return null;

    return movies.find((movie) => movie.id === id);
};

// Delete movie by id
const deleteObjectById = (id) => {
    id = parseInt(id);
    if (isNaN(id)) return false;

    const index = movies.findIndex((movie) => movie.id === id);
    if (index === -1) return false;

    movies.splice(index, 1);
    return true;
};

// Update movie by id
const updateObjectById = (id, updatedData) => {
    id = parseInt(id);
    if (isNaN(id)) return null;

    const index = movies.findIndex((movie) => movie.id === id);
    if (index === -1) return null;

    movies[index] = { ...movies[index], ...updatedData };
    return movies[index];
};

module.exports = {
    getAllObjects,
    addObject,
    getObjectById,
    deleteObjectById,
    updateObjectById
};
