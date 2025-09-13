const { body, validationResult } = require("express-validator");

const checkout = [
  body("items").isArray({ min: 1 }).withMessage("items harus array minimal 1"),
  body("items.*.product_id").isInt().withMessage("product_id harus integer"),
  body("items.*.qty").isInt({ min: 1 }).withMessage("qty minimal 1"),
  body("paid").isNumeric().withMessage("paid harus numerik"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res
        .status(422)
        .json({
          errors: errors
            .array()
            .map((e) => ({ item_name: e.param, message: e.msg })),
        });
    next();
  },
];

module.exports = { checkout };
