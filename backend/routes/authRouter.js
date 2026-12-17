const express=require("express");
const { validateLogin } = require("../middlwares/validateAuth");
const { login} = require("../controllers/authController");
const verifyToken  = require("../middlwares/verifyToken");
const router=express.Router();
router.post("/login",validateLogin,login);
module.exports=router
