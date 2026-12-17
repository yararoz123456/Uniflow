function requestLogger(req,res,next){
    console.log({
        method:req.method,
        url:req.originalUrl,
        time:new Date()
    })
    next()
}
module.exports=requestLogger