const userService = require("../services/users.service");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const JWT_SECRET = process.env.JWT_SECRET;

exports.createUser = async(req, res) => {
    try{
        const user = req.body;

        if(user.username.trim().length == 0) {
            return res.status(400).json({
                sucess: false,
                message: "Enter a valid username"
            });
        }

        if(user.email.trim().length == 0) {
            return res.status(400).json({
                sucess: false,
                message: "Enter a valid email"
            });
        }
        
        if(user.password.trim().length == 0) {
            return res.status(400).json({
                sucess: false,
                message: "Enter a valid password"
            });
        }
    
        const passwordHash = await bcrypt.hash(user.password, 10);
        user.password = passwordHash;

        const newUser = await userService.createUser(user);

        const token = jwt.sign( 
            {
                id: newUser._id,
                email: newUser.email,
                role: newUser.role
            }, 
            JWT_SECRET, 
            { expiresIn: '10h' }
        );

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role
            },
            token: token
        });
 
    } catch(err) {
        console.log("Signup controller error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to create user",
            error: err.message
        });
    }
};

exports.loginUser = async(req, res) => {
    try{
        const user = req.body;

        if(user.email.trim().length == 0) {
            return res.status(400).json({
                sucess: false,
                message: "Enter a valid email"
            });
        }
        
        if(user.password.trim().length == 0) {
            return res.status(400).json({
                sucess: false,
                message: "Enter a valid password"
            });
        }

        const dbUser = await userService.findUserByEmail(user.email);

        if (!dbUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(user.password, dbUser.password);

        if(!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token =  jwt.sign(
            {
                id: dbUser._id,
                email: dbUser.email,
                role: dbUser.role
            },
            JWT_SECRET,
            { expiresIn: "10h" }
        );

        return res.status(200).json({
            success: true,
            message: "Login sucessfully",
            token: token,
            user: {
                id: dbUser._id,
                username: dbUser.username,
                email: dbUser.email,
                role: dbUser.role
            }
        });
    } catch(err) {
        console.log("Login controller error:", err);

        return res.status(500).json({
            success: false,
            message: "Unable to login",
            error: err.message
        });
    }
};

exports.findUser = async (req, res) => {
    try {
        const users = await userService.findUser();

        return res.status(200).json({
            success: true,
            data: users
        });

    } catch(err) {
        return res.status(500).json({
            success: false,
            message: "Unable to fetch users"
        });
    }
};