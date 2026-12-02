import { Router } from "express";
import { body } from "express-validator";
import { updateProfile } from "../controllers/user.controller.js";
import { loggedInUserOnly } from "../middlewares/loggedInUserOnly.js";
import useAsync from "../../utils/useAsync.js";

const userRouter = Router();

userRouter.put(
  "/update-profile",
  loggedInUserOnly,
  [
    body("firstname")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("First name cannot be empty"),
    body("lastname")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Last name cannot be empty"),
    body("email")
      .optional()
      .isEmail()
      .withMessage("Invalid Email Format"),
  ],
  useAsync(updateProfile)
);

export default userRouter;
