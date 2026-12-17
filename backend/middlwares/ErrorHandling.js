function ErrorHandling(err,req,res){
    const codeStatus=err.status || 500;
   return res.status(codeStatus).json({
        success:false,
        message:err.message || "Internal Server Error"
    })
}
module.exports=ErrorHandling