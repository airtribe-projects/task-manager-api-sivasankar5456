const express = require('express');
const validateTask = require('../middleware/taskValidator');
const validateTaskQuery = require('../middleware/validateTaskQuery');
const {
    getAllTask, getTaskById,
    createTask, updateTask,
    deleteTask, getTasksByPriority
} = require('../controllers/taskController')


const router = express.Router();

// // applying query validator for all routes, so invalid query will be validated on all routes 
router.use(validateTaskQuery) 

// router.get('/', validateTaskQuery,getAllTask); // applying query for only where it is needed


router.get('/', getAllTask);

// priority FIRST
router.get('/priority/:level', getTasksByPriority);

// id AFTER
router.get('/:id', getTaskById);

router.post('/', validateTask, createTask);
router.put('/:id', validateTask, updateTask);
router.delete('/:id', deleteTask);

// router.get('/', getAllTask);
// router.get('/:id', getTaskById);
// router.post('/', validateTask, createTask);
// router.put('/:id', validateTask, updateTask);
// router.delete('/:id', deleteTask);

// router.get('/priority/:level', getTasksByPriority);

module.exports = router