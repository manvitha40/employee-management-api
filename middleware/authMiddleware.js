import jwt from "jsonwebtoken";
import Employee from "../models/Employee.js";

const protect = async (req, res, next) => {
    try {

        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not Authorized"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.employee = await Employee.findById(
            decoded.id
        ).select("-password");

        next();

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Token Failed"
        });
    }
};

export default protect;