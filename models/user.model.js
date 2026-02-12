import mongoose from 'mongoose';


const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  department: {
    type: String,
    required: true  
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const Employee = mongoose.model("Employee", EmployeeSchema);
