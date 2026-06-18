import { body } from "express-validator"

const validation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage("Name is required."),
    body('email')
        .trim()
        .notEmpty()
        .withMessage("Email is required.")
        .isEmail()
        .withMessage("Please Enter Proper Email."),
    body('password')
        .notEmpty()
        .withMessage("password required")
        .isLength({min : 8})
        .withMessage("Password 8 char...")
        .isStrongPassword()
        .withMessage("Please Enter strong password.")
]

export default validation;