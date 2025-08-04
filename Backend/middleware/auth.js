import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    const token = (
        req.headers?.authorization?.split(' ')[1] ||
        req.headers?.token ||
        req.cookies?.token
    );

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access denied. No token provided"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id; // This is correctly setting userId
        next();
    } catch (err) {
        console.error(`Auth Failed: ${err.name}`);
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
};




export default authMiddleware;