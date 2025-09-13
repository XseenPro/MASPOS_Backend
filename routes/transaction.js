const router = require("express").Router();
const c = require("../app/controller/transaction.controller");
const v = require("../app/validator/transaction.validator");
const AuthMiddleware = require("../middleware/auth.middleware");

/**
 * @swagger
 * /transactions:
 *   get:
 *     tags: [Transactions]
 *     summary: List transaksi user login
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CheckoutResponse'
 */
router.get("/transactions", AuthMiddleware, c.index)

/**
 * @swagger
 * /transactions/checkout:
 *   post:
 *     tags: [Transactions]
 *     summary: Checkout transaksi baru
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CheckoutPayload'
 *     responses:
 *       201:
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CheckoutResponse'
 *       400:
 *         description: Bad Request
 */
router.post("/transactions/checkout", AuthMiddleware, v.checkout, c.checkout);

module.exports = router;
