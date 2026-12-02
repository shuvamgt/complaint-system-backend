import { Router } from "express";
import { body } from "express-validator";
import { addDepartment, fetchDepartments,deleteDepartment } from "../controllers/department.controller.js";
import { loggedInUserOnly } from "../middlewares/loggedInUserOnly.js";
import useAsync from "../../utils/useAsync.js";
import authorize from "../middlewares/authorize.js";

const departmentRouter = Router();
departmentRouter.get("/fetch", loggedInUserOnly, authorize(["Admin", "Super Admin","Student"]), useAsync(fetchDepartments))
  .post("/add", loggedInUserOnly, authorize(["Super Admin"]), [body('depName')
    // .isString("Department name must be a string")
    // .isEmpty("Department name is required")

  ],
    useAsync(addDepartment)
  ).delete("/delete/:id", loggedInUserOnly, authorize(["Super Admin"]), useAsync(deleteDepartment));
export { departmentRouter };