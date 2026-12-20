import {
  getEmployee,
  updateActivityTime,
  getLastActivity,
  getPin,
} from "../Services/lowJSON.js";

const key = "123456"; // test

export function getEmployeeList(req, res) {
  const data = getEmployee();
  if (data && Array.isArray(data)) {
    res.status(200).json(["Ahamd,Desi,Zaskia"]);
  } else {
    console.log(`[EMPLOYEE] cannot get data employee`);
    res.status().json({});
  }
}

export function login(req, res) {
  //enkripsi
  const pin = req.body.pin;
  const pickerName = req.body.pickerName;
  //lakukan HASH
  //get pin from db
  const pinDB = getPin(pickerName);
  //compare
  if (pin === pinDB) {
    res.status(200).send({});
    //update Last Actvity
    updateActivityTime(pickerName);
    //upadte Number Retry
  } else {
    res.status(400).send({});
  }
}
