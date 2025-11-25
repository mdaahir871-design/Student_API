const {getAllObjects, getObjectById, addObject, updateObjectById, deleteObjectById} = require('../data/databaseGeneric.js');


const getAllStudents = async (req, res) => {
    try {
            const students = await getAllObjects();
            res.status(200).json({ sucess: true, data: students });
        } catch (error) {
            res.status(500).json({ sucess: false, error: "Something went wrong" });
        }
};

const getSingleStudents = async (req, res) => {
    try {
        const student = await getObjectById(req.params.id);

        res.status(200).json({ sucess: true, data: student });
    } catch (error) {
        res.status(500).json({ sucess: false, error: "Something went wrong" });
    }
};

const createStudents = async (req, res) => {
    try {
        const {name , age} = req.body;

        const newStudent = await addObject({name, age});

        res.status(201).json({ sucess: true, data: newStudent });
    } catch (error) {
     res.status(500).json({ sucess: false, error: "Something went wrong" });
    }
};

const updateStudents = async (req, res) => {
    try {
        const id = req.params.id;
        const {name, age} = req.body;

        const updatedStudent = await updateObjectById(id, {name, age});

        res.status(200).json({ sucess: true, data: updatedStudent });
    } catch (error) {
        res.status(500).json({ sucess: false, error: "Something went wrong" });
    }
};

const deleteStudents = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await deleteObjectById(id);
        if (deleted) {
            res.status(200).json({ sucess: true, message: "Student deleted successfully" });
        }
    } catch (error) {
        res.status(500).json({ sucess: false, error: "Something went wrong" });
    }
};

module.exports = {
    getAllStudents,
    getSingleStudents,
    createStudents,
    updateStudents,
    deleteStudents
};  
