import express from "express";
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

import {
    createEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
} from "../controllers/employeeController.js";

const router = express.Router();

router.post("/", createEmployee);

router.get("/", protect, getEmployees);

router.get("/:id", protect, getEmployeeById);

router.put("/:id", protect, updateEmployee);

router.delete(
    "/:id",
    protect,
    adminOnly,
    deleteEmployee
);

export default router;