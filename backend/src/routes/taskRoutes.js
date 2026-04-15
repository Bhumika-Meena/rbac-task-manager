const express = require("express");
const { body, param } = require("express-validator");
const {
  createTask,
  getTasks,
  getAllTasksForAdmin,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");
const { validateRequest } = require("../middleware/validationMiddleware");

const router = express.Router();

router.use(protect);

/**
 * @openapi
 * /api/v1/tasks/admin/all:
 *   get:
 *     tags: [Admin]
 *     summary: Get all tasks across users (admin only)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All tasks fetched
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get("/admin/all", allowRoles("admin"), getAllTasksForAdmin);

/**
 * @openapi
 * /api/v1/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: Get tasks for authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Tasks fetched
 *       401:
 *         description: Unauthorized
 *   post:
 *     tags: [Tasks]
 *     summary: Create a new task
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskRequest'
 *     responses:
 *       201:
 *         description: Task created
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 */
router
  .route("/")
  .get(getTasks)
  .post(
    [body("title").trim().notEmpty().withMessage("Title is required"), validateRequest],
    createTask
  );

/**
 * @openapi
 * /api/v1/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Get single task by id (owner or admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task fetched
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Task not found
 *   put:
 *     tags: [Tasks]
 *     summary: Update own task
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskRequest'
 *     responses:
 *       200:
 *         description: Task updated
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Task not found
 *   delete:
 *     tags: [Tasks]
 *     summary: Delete task (owner or admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Task not found
 */
router
  .route("/:id")
  .get([param("id").isMongoId().withMessage("Invalid task id"), validateRequest], getTaskById)
  .put(
    [
      param("id").isMongoId().withMessage("Invalid task id"),
      body("title")
        .optional()
        .isString()
        .trim()
        .notEmpty()
        .withMessage("Title cannot be empty"),
      body("description").optional().isString().withMessage("Description must be a string"),
      validateRequest,
    ],
    updateTask
  )
  .delete([param("id").isMongoId().withMessage("Invalid task id"), validateRequest], deleteTask);

module.exports = router;
