import express from "express";
import { createDepartment, getAllDepartments, getDepartmentById, updateDepartment, deleteDepartment } from "../controllers/department.controller.js";  

const router = express.Router();


// create a department route

router.post("/create", createDepartment);

// get all departments route

router.get("/all", getAllDepartments);

// get a department by id route

router.get("/:id", getDepartmentById);

// update a department route

router.put("/:id", updateDepartment);

// delete a department route

router.delete("/:id", deleteDepartment);


// update a department route



















export default router;