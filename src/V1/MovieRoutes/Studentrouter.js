const express = require('express');

const {getAllStudents, getSingleStudents, createStudents, updateStudents, deleteStudents} = require('../moviecntrollers/studentController');

const router = express.Router();



// GET | localhost:3002/api/V1/students
router.get('/', getAllStudents);

// GET | localhost:3002/api/V1/students/098765
router.get('/:id',getSingleStudents);

// GET | localhost:3002/api/V1/students
router.post('/', createStudents);

// PUT | localhost:3002/api/V1/students/098765
router.put('/:id', updateStudents);

// DELETE | localhost:3002/api/V1/students/098765 
router.delete('/:id', deleteStudents);  

module.exports = router;