const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/users', userController.create.bind(userController));
router.get('/users', userController.getAll.bind(userController));
router.get('/users/:id', userController.getById.bind(userController));
router.put('/users/:id', userController.update.bind(userController));
router.delete('/users/:id', userController.delete.bind(userController));

module.exports = router;