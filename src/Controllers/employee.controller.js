import { getEmployee } from "../Services/lowJSON.js";
export function getEmployeeList(req, res) {
  const data = getEmployee();
  if (data && Array.isArray(data)) {
    res.status(200).json(["Ahamd,Desi,Zaskia"]);
  } else {
    console.log(`[EMPLOYEE] cannot get data employee`);
    res.status().json({});
  }
}
