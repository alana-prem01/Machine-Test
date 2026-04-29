const jwt = require("jsonwebtoken")
const User = require("../models/User")

module.exports = async(req,res,next)=>{
    try{
        const token = req.header("Authorization")

        if(!token){
            return res.status(401).json({message : "No token , access denied"})
        }

        const verified = jwt.verify(token,process.env.JWT_SECRET)

        const user = await User.findById(verified.id).select("-password")
        req.user = user
        next()
    }catch(error){
        res.status(401).json({message:"Invalid token"})
    }
}