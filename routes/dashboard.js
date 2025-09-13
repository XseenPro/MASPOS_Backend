const router = require("express").Router();
const DashboardController = require("../app/controller/dashboard.controller");
const AuthMiddleware = require("../middleware/auth.middleware");

/**
 * @swagger
 * /dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Dashboard data user login
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 */
router.get("/dashboard", AuthMiddleware, DashboardController.index);

module.exports = router;
