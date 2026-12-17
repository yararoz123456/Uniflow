const pool = require("../config/db")
const bcrypt=require("bcrypt")
const findUserbyUsername=async(username)=>{
    const result=await pool.query(`
        select * from users
        where username=$1
        `,[username])
    return result.rows[0] || null
} 
const verifyPassword=(password,hash_password)=>{
    return bcrypt.compare(password,hash_password);
}
// const resetPassword2=async(university_number,email,national_number)=>{
//     const result=await pool.query(`
//         select users.is_active , students.university_number, users.email, students.national_number from users inner join students
//         on students.user_id=users.id
//         where students.university_number=$1 AND users.email=$2 AND students.national_number=$3
//     `,[university_number,email,national_number])
//     return result.rows[0] || null
// }
module.exports={
    findUserbyUsername,
    verifyPassword,
}