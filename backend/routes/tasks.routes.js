const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasks.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware);

router.get('/', tasksController.getAll);
router.post('/', tasksController.create);
router.get('/reminders', tasksController.getReminders);
router.get('/:id', tasksController.getById);
router.put('/:id', tasksController.update);
router.delete('/:id', tasksController.remove);

module.exports = router;
