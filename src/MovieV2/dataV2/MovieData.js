

// Movie data
let movies = [
    { id: 1, movieTitle: 'Inception', releseYear: 2010, movieInfo: { genre: 'Sci-Fi',  director: 'Christopher Nolan', duration: 148, ageRating: 'PG-13', link: 'https://www.imdb.com/title/tt1375666/', mainCharacter: 'Dom Cobb', funFact: 'Inception is known for its complex narrative structure and stunning visual effects.', mainBirthday: 'November 11, 1974', movieSpoil: 'Dom Cobb is a skilled thief who enters the dreams of others to steal secrets.', imgLink: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg' } },
    { id: 2, movieTitle: 'The Dark Knight', releseYear: 2008, movieInfo: { genre: 'Action',  director: 'Christopher Nolan', duration: 152, ageRating: 'PG-13', link: 'https://www.imdb.com/title/tt0468569/', mainCharacter: 'Bruce Wayne', funFact: 'The Dark Knight is known for Heath Ledger\'s iconic performance as the Joker.', mainBirthday: 'April 4, 1979', movieSpoil:'joker dies in a Goffy ass way', imgLink: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg' } },
    { id: 3, movieTitle: 'Interstellar', releseYear: 2014, movieInfo: { genre: 'Sci-Fi', director: 'Christopher Nolan', duration: 169, ageRating: 'PG-13', link: 'https://www.imdb.com/title/tt0816692/', mainCharacter: 'Cooper', funFact: 'Interstellar explores complex scientific concepts like black holes and time dilation.', mainBirthday: 'November 7, 1974',  movieSpoil: 'Cooper travels through a wormhole in search of a new habitable planet for humanity.', imgLink: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg' } },
    { id: 4, movieTitle: 'Pulp Fiction', releseYear: 1994, movieInfo: { genre: 'Crime', director: 'Quentin Tarantino', duration: 154, ageRating: 'R', link: 'https://www.imdb.com/title/tt0110912/', mainCharacter: 'Jules Winnfield', funFact: 'Pulp Fiction is known for its eclectic dialogue, ironic mix of humor and violence, nonlinear storyline, and a host of cinematic allusions and pop culture references.', mainBirthday: 'March 27, 1963', movieSpoil: 'Vincent Vega dies', imgLink: 'https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'} },
    { id: 5, movieTitle: 'The Matrix', releseYear: 1999, movieInfo: {genre: 'Sci-Fi', director: 'The Wachowskis', duration: 136, ageRating: 'R', link: 'https://www.imdb.com/title/tt0133093/', mainCharacter: 'Neo', funFact: 'The Matrix is known for its groundbreaking visual effects and philosophical themes.', mainBirthday: 'June 21, 1964',  movieSpoil: 'Neo discovers the truth about the Matrix and his role as "The One".', imgLink: 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg'} },
    { id: 6, movieTitle: 'Forrest Gump', releseYear: 1994, movieInfo: { genre: 'Drama', director: 'Robert Zemeckis', duration: 142, ageRating: 'PG-13', link: 'https://www.imdb.com/title/tt0109830/', mainCharacter: 'Forrest Gump', funFact: 'Forrest Gump is known for its memorable quotes and heartwarming story.', mainBirthday: 'July 6, 1951',  movieSpoil: 'Forrest Gump lives an extraordinary life despite his limited intelligence.', imgLink: 'https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'} },
    { id: 7, movieTitle: 'The Lord of the Rings: The Return of the King', year: 2003, movieInfo: {genre: 'Fantasy', director: 'Peter Jackson', duration: 201, ageRating: 'PG-13', link: 'https://www.imdb.com/title/tt0167260/', mainCharacter: 'Aragorn', funFact: 'The Lord of the Rings: The Return of the King won 11 Academy Awards, including Best Picture.', mainBirthday: 'October 13, 1961', movieSpoil: 'Aragorn becomes the king of Gondor and leads the forces of good to victory.', imgLink:'https://m.media-amazon.com/images/M/MV5BMTZkMjBjNWMtZGI5OC00MGU0LTk4ZTItODg2NWM3NTVmNWQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'} },
    { id: 8, movieTitle: 'The Shawshank Redemption', releseYear: 1994, genre: 'Drama', movieInfo: { director: 'Frank Darabont', duration: 142, ageRating: 'R', link: 'https://www.imdb.com/title/tt0111161/', mainCharacter: 'Andy Dufresne', funFact: 'The Shawshank Redemption is based on a novella by Stephen King.', mainBirthday: 'June 28, 1959', movieSpoil: 'Andy Dufresne escapes from Shawshank prison after years of wrongful imprisonment.', imgLink:'https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'} },
    { id: 9, movieTitle: 'Fight Club', releseYear: 1999, movieInfo: { genre: 'Drama',   director: 'David Fincher', duration: 139, ageRating: 'R', link: 'https://www.imdb.com/title/tt0137523/', mainCharacter: 'Tyler Durden', funFact: 'Fight Club was based on a novel by Chuck Palahniuk.', mainBirthday: 'August 28, 1962', movieSpoil: 'Tyler Durden dies', imgLink: 'https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'} },
    { id: 10, movieTitle: 'The Godfather', releseYear: 1972, movieInfo: {genre: 'Crime',  director: 'Francis Ford Coppola', duration: 175, ageRating: 'R', link: 'https://www.imdb.com/title/tt0068646/', mainCharacter: 'Vito Corleone', funFact: 'The Godfather is widely regarded as one of the greatest films in world cinema and one of the most influential, especially in the gangster genre.', mainBirthday: 'April 7, 1939' , movieSpoil: 'Vito Corleone leads his crime family with power and influence.', imgLink:'https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_.jpg'} },
    { id: 11, movieTitle: 'The Avengers', releseYear: 2012, movieInfo: {genre: 'Action', director: 'Joss Whedon', duration: 143, ageRating: 'PG-13', link: 'https://www.imdb.com/title/tt0848228/', mainCharacter: 'Tony Stark', funFact: 'The Avengers was the first Marvel movie to gross over $1 billion worldwide.', mainBirthday: 'May 29, 1970', movieSpoil: 'The Avengers assemble to save the world from an alien invasion.', imgLink:'https://m.media-amazon.com/images/M/MV5BNGE0YTVjNzUtNzJjOS00NGNlLTgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'} },
    { id: 12, movieTitle: 'Gladiator', releseYear: 2000, movieInfo: { genre: 'Action', director: 'Ridley Scott', duration: 155, ageRating: 'R', link: 'https://www.imdb.com/title/tt0172495/', mainCharacter: 'Maximus' , funFact: 'Maximus was a Roman general who became a gladiator to avenge the murder of his family.', mainBirthday: 'January 30, 1966', movieSpoil: 'Maximus seeks revenge for the murder of his family and fights for justice in the arena.', imgLink:'https://m.media-amazon.com/images/M/MV5BYWQ4YmNjYjEtOWE1Zi00Y2U4LWI4NTAtMTU0MjkxNWQ1ZmJiXkEyXkFqcGc@._V1_.jpg'} },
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

// Get MovieTitle, releasYear and link by id
const getObjectDetailsById = (id) => {
    id = parseInt(id);
    if (isNaN(id)) return null; // Invalid id
    const movie = movies.find((movie) => movie.id === id);
    return movie ? { movieTitle: movie.movieTitle, releasYear: movie.releseYear, link: movie.movieInfo.link} : null;
};

// Get MovieTitle, MainCharacter, funFact by id and movieSpoil
const getObjectFunFactById = (id) => {
    id = parseInt(id);
    if (isNaN(id)) return null; // Invalid id
    const movie = movies.find((movie) => movie.id === id);
    return movie ? {movieTitle: movie.movieTitle, mainCharacter: movie.movieInfo.mainCharacter, funFact: movie.movieInfo.funFact, movieSpoil: movie.movieInfo.movieSpoil } : null;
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
    getObjectDetailsById,
    getObjectFunFactById,
    deleteObjectById,
    updateObjectById,
};
