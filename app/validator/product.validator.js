const { check, validationResult } = require("express-validator");

const store = [
  check("name").not().isEmpty().withMessage("name can not be empty!"),
  check("category_id").isInt().withMessage("category_id harus integer"),
  check("price").isNumeric().withMessage("price harus numerik"),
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

module.exports = { store };
