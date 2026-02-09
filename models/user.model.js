import mongoose from 'mongoose';





const employeeSchema = new mongoose.schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,   
        required: true,
        unique: true
    },
    position: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },

}, { timestamps: true });