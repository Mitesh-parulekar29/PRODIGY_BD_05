const express = require("express");
const router = express.Router();

const { register , login} = require("../controllers/authController");
const { body , validationResult } = require("express-validator");

const validateRequest = (req,res,next) =>
{
    const errors = validationResult(req);
    if(!errors.isEmpty())
    {
        return res.status(400).json(
            {
                errors : errors.array()
            }
        );
    }
    next();
};

router.post(
    "/register",
    [
        body("name").trim().isLength({min : 2, max: 50}),
        body("email").isEmail().normalizeEmail(),
        body("password").isLength({ min:8 }),
        body("phone").optional({ values : "falsy"}).isString()
    ],
    validateRequest,
    register
);

router.post(
    "/login",
    [
        body("email").isEmail().normalizeEmail(),
        body("password").notEmpty()
    ],
    validateRequest,
    login
);

module.exports = router;