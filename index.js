import express from 'express';
import dotenv from 'dotenv';
import { conectDB } from './config/db.config.js';
import employeeRoutes from './routes/employee.route.js';
import departmentRoutes from './routes/department.rooute.js';
import authRoutes from './routes/user.route.js';

dotenv.config();


const app = express();

app.use(express.json());

app.use('/api', employeeRoutes);
app.use('/api/departments', departmentRoutes);
app.use("/auth", authRoutes);





app.get('/', (req, res) => {
    res.send ('api running on localhost 5500')


})


app.listen(5500, ()=> {
    console.log ("api running on port 5500")

    conectDB();
})
