
const regservice = require("../services/regservice");
let regmodel=require("../models/regmodel.js");
exports.regCtrl=(req,res)=>{
    let {name,email ,contact,username,password}=req.body;
    let result=regservice.acceptRegData(name,email,contact,username,password);
   res.render("register",{msg:result});
}
exports.homepage=(req,res)=>{
  res.render("home.ejs");
}
exports.signUpPage=(req,res)=>{
  res.render("register.ejs",{msg:" "});
}
exports.signInPage=(req,res)=>{
  res.render("login.ejs" ,{msg:" "});
}
exports.validateUser = async (req, res) => {
  try {
    let { username, password } = req.body;
    let result = await regmodel.validateUserFromDb(username, password);
    if (result.length > 0) {
      res.render("dashboard.ejs");
    } else {
      res.render("login.ejs", { error: "Invalid username or password" });
    }
  } catch (err) {
    res.render("error.ejs", { error: "An unexpected error occurred" });
  }
}
