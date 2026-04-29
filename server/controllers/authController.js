const User = require("../models/User")
const argon2 = require("argon2")
const jwt = require("jsonwebtoken")

//Register Usre
exports.register = async (req, res) => {
    try {
        const { email, password } = req.body

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        const hashedPassword = await argon2.hash(password)
        const user = await User.create({
            email,
            password: hashedPassword
        })
        res.status(201).json({
            message: "User registered successfully"
        })

    }
    catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


//Login User

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const validPassword = await argon2.verify(user.password, password)
        if (!validPassword) {
            return res.status(400).json({ message: "Invalid email or password" })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )
        res.json({ token, user: { id: user._id, email: user.email } })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

// get Profile

exports.getProfile = async(req,res)=>{
    res.json({
        message : " Welcome to Dashboard",
        user:req.user
    })
}