const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// POST API FOR USER
// http://localhost:8081/users/create
router.post('/create', userController.createUser);

// GET ALL USERS
// http://localhost:8081/users
router.get('/', userController.getAllUsers);

// GET USER BY ID
// http://localhost:8081/users/:id
router.get('/:id', userController.getUserById);

// UPDATE USER
// http://localhost:8081/users/:id
router.put('/:id', userController.updateUser);

// DELETE USER
// http://localhost:8081/users/:id
router.delete('/:id', userController.deleteUser);

module.exports = router;