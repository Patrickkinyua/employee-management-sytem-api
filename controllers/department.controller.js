import { Employee } from "../models/user.model.js";
import { Department } from "../models/department.model.js";



export const createDepartment = async (req,res) => {
    const {name , description } =  req.body;
    if (!name || !description) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        })
    }
    try {
        const exstingDepartment = await Department.findOne({ name });

        if (exstingDepartment) {
            return res.status(400).json({
                success: false,
                message: "Department already exists"
            })
        }

        const newDepartment = await Department.create({
            name,
            description
        })

        return res.status(201).json({
            success: true,
            message: "Department created successfully",
            department: newDepartment
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}

export const getAllDepartments = async (req,res ) => {
    try {
        const departments = await Department.find();
        return res.status(200).json({
            success: true,
            message: "Departments fetched successfully",
            departments
        })
    } catch (error) {
        return res.status(500).json ({success: false, message: "failed to fetch departments", error: error.message})
        
    }
}

export const getDepartmentById  = async (req,res) => {
    const {id } = req.params;
    try {
        const department = await Department.findById(id);
        if (!department) return res.status(404).json({success: false, message: "Department not found"});
        return res.status(200).json({success: true, message: "Department fetched successfully", department})
    } catch (error) {
        return res.status(500).json({success: false, message: "Failed to fetch department", error: error.message})
        
    }

}

export const updateDepartment = async (req,res) => {
    const {id} = req.params;
    const {name, description} = req.body;
    try {
        const department = await Department.findById(id);
        if (!department) return res.status(404).json({success: false, message: "Department not found"});

        department.name = name || department.name;
        department.description = description || department.description;
        await department.save();

        return res.status(200).json({success: true, message: "Department updated successfully", department})
    }
        catch (error) {
            return res.status(500).json({success: false, message: "Failed to update department", error: error.message})
        }
}

export const deleteDepartment = async (req,res) => {
    const {id} = req.params;
    try {
        const department = await Department.findByIdAndDelete(id);
        if (!department) return res.status(404).json({success: false, message: "Department not found"});
        return res.status(200).json({success: true, message: "Department deleted successfully"})
    } catch (error) {
        return res.status(500).json({success: false, message: "Failed to delete department", error: error.message})
    }
}