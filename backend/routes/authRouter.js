const express=require("express");
const { validateLogin } = require("../middlwares/validateAuth");
const { login,getMe} = require("../controllers/authController");
const verifyToken  = require("../middlwares/verifyToken");
const router=express.Router();
router.post("/login",validateLogin,login);
router.get("/me",verifyToken,getMe)
module.exports=router
