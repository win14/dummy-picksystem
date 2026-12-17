import express from "express";
const employeeRoute = express.Router();
import {getEmployeeList} from "../Controllers/employee.controller.js"


employeeRoute.get("/getemployee", getEmployeeList);
export default employeeRoute;
