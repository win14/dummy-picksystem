import express from "express";
const employeeRoute = express.Router();
import { getEmployeeList, login } from "../Controllers/employee.controller.js";
import { employeeLoginSchema } from "../schema/invoice.joi.schema.js";
import validate from "../middleware/validate.middleware.js";

employeeRoute.get("/getemployee", getEmployeeList);
employeeRoute.post("/login", validate(employeeLoginSchema), login);
export default employeeRoute;
