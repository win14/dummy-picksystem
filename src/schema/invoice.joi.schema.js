import Joi from "joi";

const checkItemSchema = Joi.object({
  invoiceID: Joi.string().required(),
  pickerName: Joi.string().required(),
  barcode: Joi.string().optional(),
  pid: Joi.number().required(),
}).required();

const pendingPickingSchema = Joi.object({
  invoiceID: Joi.string().min(10).required(),
  pickerName: Joi.string().required(),
}).required();

const checkPrint = Joi.object({
  invoiceID: Joi.string().min(10).required(),
  pickerName: Joi.string().required(),
}).required();

const getInvoice = Joi.object({
  invoiceID: Joi.string().optional(),
  pickerName: Joi.string().required(),
}).required();

const getInvoiceManual = Joi.object({
  invoiceID: Joi.string().required(),
  pickerName: Joi.string().required(),
}).required();

const getInvoicePrio = Joi.object({
  pickerName: Joi.string().required(),
}).required();

const employeeLoginSchema = Joi.object({
  pickerName: Joi.string().required(),
  pin: Joi.string().required(),
}).required();

export {
  checkItemSchema,
  pendingPickingSchema,
  checkPrint,
  getInvoice,
  getInvoiceManual,
  getInvoicePrio,
  employeeLoginSchema,
};
