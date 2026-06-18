const adminOnly = (req, res, next) => {

    if (req.employee.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin Access Required"
        });
    }

    next();
};

export default adminOnly;