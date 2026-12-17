import express from "express";
const employeeRoute = express.Router();
import {getEmployeeList} from "./../Controllers/employee.controller"

employeeRoute.get("/getemployee", getEmployeeList);
export default employeeRoute;
