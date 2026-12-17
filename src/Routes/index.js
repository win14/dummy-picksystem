import express from "express";
import invoiceRouter from "./invoice.route.js";
import employeeRouter from "./employee.route.js";
const apiroute = express.Router();

apiroute.use("/invoice", invoiceRouter);
apiroute.use("/employee",employeeRouter)

export { apiroute };
