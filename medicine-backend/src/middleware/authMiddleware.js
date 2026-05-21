const jwt = require("jsonwebtoken");


const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;   // reads token from frondend request
        if (!authHeader) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1]; //this split [" "," "]and takes token part

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;  // stores looged-in user info and  now every protected routre knows it id,password
        next();
    } catch (error) {
        console.error(error);
        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = verifyToken;