// src/routes/regroutes.js

const express = require("express");
const router = express.Router();
const regCtrl = require("../controllers/regCtrl.js");

router.post("/homepage", regCtrl.regCtrl); 
router.get("/",regCtrl.homepage);
router.get("/signup",regCtrl.signUpPage);
router.post("/register",regCtrl.regCtrl);
router.get("/signin",regCtrl.signInPage);
router.post("/validate",regCtrl.validateUser);


module.exports = router;
