import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const authMiddleware = {
    verifyToken: async (req, res, next) => {
        try {
            const token = req.cookies.sBridgeSaturday;

            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "You are not logged In"
                });
            }

            // Verify JWT token
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            // Find authenticated user
            const user = await User.findById(decoded.id);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "No user found"
                });
            }

            // Make user available to other controllers
            req.user = user;

            next();

        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired session"
            });
        }
    },

    authorizeRole: (role) => {
        return (req, res, next) => {

            if (!req.user || req.user.role !== role) {
                return res.status(403).json({
                    success: false,
                    message: "Unauthorised access"
                });
            }

            next();
        }
    }
};