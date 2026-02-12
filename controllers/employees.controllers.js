import { Employee } from "../models/user.model.js";



// Create a new employee

export const createEmployee = async (req, res) => {
  try {
    console.log("🔥 CONTROLLER HIT");
  console.log("BODY:", req.body);

    // 🔍 defensive check
    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing. Did you send JSON?"
      });
    }

    const { name, email, position, department } = req.body;

    // optional but recommended validation
    if (!name || !email || !position || !department) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // check if employee already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: "Employee already exists"
      });
    }

    // create new employee
    const newEmployee = new Employee({
      name,
      email,
      position,
      department
    });

    await newEmployee.save();

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      employee: newEmployee
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error while creating the employee",
      error: error.message
    });
  }
};

// Get all employees

export const getallEmplyees = async (req,res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json({success:true, message:"employees fetched successfully", employees})

    }catch(error){
        res.status(50).json({succes:false, message:"error while fetching employees", error: error.message})
    }
}

export const getEmployeeById = async (req,res) => {
    const {id} = req.params;
    try {
        const employee = await Employee.findById(id);
        if (!employee) {
            return res.status(404).json({success:false, message:"employee not found"})
        }
        res.status(200).json({success:true, message:"employee fetched successfully", employee})

    }catch(error){
        res.status(500).json({success:false, message:"error while fetching employee", error: error.message})
    }
}

export const updateEmployee = async (req, res) => {
  const { id } = req.params;
  const { name, email, position, department } = req.body;

  try {
    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    employee.name = name ?? employee.name;
    employee.email = email ?? employee.email;
    employee.position = position ?? employee.position;
    employee.department = department ?? employee.department;

    await employee.save();

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      employee
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating employee",
      error: error.message
    });
  }
};


export const deleteEmployee = async (req, res) => {
    const { id } = req.params;

    try {
        const employee = await Employee.findById(id);
        if (!employee) {
            return res.status(404).json({success:false, message:"employee not found"})
        }
        await employee.deleteOne();
        res.status(200).json({success:true, message:"employee deleted successfully"})
    } catch (error) {
        res.status(500).json({success:false, message:"error while deleting employee", error: error.message})
    }
}