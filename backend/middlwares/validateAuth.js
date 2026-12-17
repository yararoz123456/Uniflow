function validateLogin(req,res,next){
    const {username,password}=req.body;
    if(
        typeof username ==="string" &&
        username.trim() !==""
    ){
        return next()
    }
    const error=new Error("Bad Request 400");
    error.status=400;
    next(error)
}
module.exports={
    validateLogin
}