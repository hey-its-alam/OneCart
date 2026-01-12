import jwt from 'jsonwebtoken';

const isAuth = (req, res, next) => {
    try {
        let token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "user does not have token" });
        }   
        // Here you would typically verify the token and extract user information
        // For simplicity, we'll assume the token is valid and contains the userId
        let verifyToken =jwt.verify(token,process.env.JWT_SECRET) ;
        if(!verifyToken){
            return res.status(401).json({ message: "user does not have valid token" });
        }
        req.userId = verifyToken.userId;
        next();
    }
    catch (error) {
        console.error("isAuth error:", error);
        res.status(500).json({ message: `isAuth error: ${error}` });
    }
};

export default isAuth;