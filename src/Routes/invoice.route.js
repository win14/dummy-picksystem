import express from "express";
import {
  getInvoiceProcess,
  findNewProcessInvoice,
  pendingPickingInvocie,
  updateItemPickStatus,
  printInvoiceWithCheck,
  getPrioItem,
} from "../Controllers/invoice.controller.js";
import validate from "../middleware/validate.middleware.js";
import checkActivity from "../middleware/checkActivity.middleware.js";
import {
  checkItemSchema,
  pendingPickingSchema,
  checkPrint,
  getInvoice,
  getInvoiceManual,
  getInvoicePrio,
} from "../schema/invoice.joi.schema.js";

const invoiceRouter = express.Router();

invoiceRouter.get(
  "/getinvoicedata",
  validate(getInvoiceManual),
  getInvoiceProcess,
);
invoiceRouter.get("/newinvoice", validate(getInvoice), findNewProcessInvoice);
invoiceRouter.get(
  "/pendingpicking",
  validate(pendingPickingSchema),
  pendingPickingInvocie,
);
invoiceRouter.post(
  "/checkitem",
  validate(checkItemSchema),
  updateItemPickStatus,
);

invoiceRouter.post(
  "/printinvoice",
  validate(checkPrint),
  printInvoiceWithCheck,
);

invoiceRouter.get(
  "/getlastinvoice",
  validate(getInvoicePrio),
  checkActivity,
  getPrioItem,
);

export default invoiceRouter;
