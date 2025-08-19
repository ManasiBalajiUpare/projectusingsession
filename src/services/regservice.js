let conn = require("../config/db.js");
const model = require("../models/regmodel.js");
class RegService {
  acceptRegData(name, email, contact, username, password) {
    // console.log(email);
    let index = email.indexOf("@gmail.com");
    if (index != -1) {
      let result = model.saveUser(name, email,contact, username, password);
      return "registarion success";
    } else {
      return "you are not gmail user";
    }
  }
}
module.exports = new RegService();
