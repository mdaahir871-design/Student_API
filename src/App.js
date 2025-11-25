const express = require('express');
const cors = require('cors');

const studentRouter = require('./V1/routes/Studentrouter');
const movieRouter = require('./MovieV2/RoutersV2/movieRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/V1/students', studentRouter);
app.use('/api/V2/movies', movieRouter);  // <-- riktig måte å bruke router på

// Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
