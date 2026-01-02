const express = require('express');
const router = express.Router();
const { createTask, listTasks, getTask, updateTask, deleteTask } = require('../controllers/taskController');
const { authenticate } = require('../middlewares/auth');
const { authorize } = require('../middlewares/roles');
const { validateTaskCreate, validateTaskUpdate } = require('../validators/task');

router.use(authenticate);

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: List tasks (ADMIN gets all, USER gets own)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task list
 */

router.post('/', validateTaskCreate, createTask);
router.get('/', listTasks);

/**
 * @openapi
 * /tasks:
 *   post:
 *     summary: Create a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string, example: "Buy groceries" }
 *               description: { type: string, example: "Milk, bread" }
 *               status: { type: string, enum: [pending, in_progress, done], example: pending }
 *     responses:
 *       201:
 *         description: Created
 */
router.get('/:id', getTask);
router.put('/:id', validateTaskUpdate, updateTask);

/**
 * @openapi
 * /tasks/{id}:
 *   delete:
 *     summary: Delete a task (ADMIN only)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete('/:id', authorize('ADMIN'), deleteTask);

module.exports = router;
