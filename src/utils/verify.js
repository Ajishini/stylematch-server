const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

exports.verify = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1];

        if(!token){
            return res.status(401).json({
                sucess: false,
                messge: "Token not provided"
            });
        }
     
        const user = jwt.verify(token, JWT_SECRET);

            req.user = user;

            next();
            
    } catch(err) {
        return res.status(401).json({
            succes: false,
            message: "Session expired..."
        });
    }
};