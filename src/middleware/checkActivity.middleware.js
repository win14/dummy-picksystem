import { getLastActivity, updateActivityTime } from "../Services/lowJSON.js";

const COMPARE = 2;

export default function check(req, res, next) {
  // check if pickername is available
  const diff = COMPARE * 60 * 60 * 1000;
  const now = Date.now();
  const pickerName = req?.body?.pickerName;
  //get picker name last activity
  try {
    const lastActivity = getLastActivity(pickerName);
    //compare with now
    if (lastActivity) {
      if (now - lastActivity > diff) {
        res.status(401).json({
          message: "please login",
        });
      } else {
        updateActivityTime(pickerName);
        next();
      }
    } else {
      //null value
      res.status(401).json({
        message: "please login",
      });
    }
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
}
