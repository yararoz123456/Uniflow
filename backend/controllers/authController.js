const pool = require("../config/db");
const { findUserbyUsername, verifyPassword, resetPassword2 } = require("../services/authServer");
const { generateToken } = require("../utils/generteToken");
async function login(req,res,next){
    const {username,password}=req.body
    try{
        const user=await findUserbyUsername(username);
        if(!user){
            const error=new Error("incorrect username or password");
            error.status=403;
           return next(error);
        }
        if(!user.is_active){
            const error=new Error("Accout 's not active");
            error.status=401;
            return next(error);
        }
        const isVerifyPassword=await verifyPassword(password,user.password_hash);
        if(!isVerifyPassword){
            const error=new Error("incorrect username or password");
            error.status=403
            return next(error)
        }
        const token=generateToken(user)
        res.status(200).json({
            success:true,
            message:"Successfuly login in your account",
            data:{
                username,
                email:user.email,
                role:user.role,
                token
            }
        })
    }catch(error){
        next(error)
    }
}
async function getMe(req, res, next) {
    try {
        const { username } = req.user;

        const user = await findUserbyUsername(username);

        if (!user || !user.is_active) {
            const error = new Error("Account is unavailable");
            error.status = 401;
            return next(error);
        }

        return res.status(200).json({
            user_id: user.user_id,
            username: user.username,
            full_name: user.full_name,
            role: user.role,
            must_change_password: user.must_change_password
        });

    } catch (error) {
        next(error);
    }
}
// async function resetPassword(req,res,next){
//     const {university_number,email,national_number}=req.body;
//     try{
//         const user=await resetPassword2(university_number,email,national_number);
//         if(!user){
//             const error=new Error("incorrect university number or email");
//             error.status=403;
//            return next(error);
//         }
//           if(!user.is_active){
//             const error=new Error("Accout 's not active");
//             error.status=401;
//             return next(error);
//         }
//         res.status(200).json({
//             success:true,
//             data:{
//                user
//             }
//         })

//     }catch(error){
//         next(error)
//     }
// }
// async function getUser(req,res,next){
//     try{
//         const result =await pool.query(`select * from users`)
//         if(result){
//             return res.status(200).json({
//                 success:true,
//                 data:result.rows
//             })
//         }
//     }catch(error) {next(error)}
// }
module.exports={
    login,
    getMe
}