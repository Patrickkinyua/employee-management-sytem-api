import mongoose from 'mongoose';



const userschema = new mongoose.schema ({
    name: {
        type: String,
        required: true
    },
    email: {
        required: true,
        type: String,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

const User = mongoose.model("User", userschema);

export default User;