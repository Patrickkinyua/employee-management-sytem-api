
import express from 'express';
import { createEmployee,getallEmplyees ,getEmployeeById,updateEmployee,deleteEmployee} from '../controllers/employees.controllers.js';

const router = express.Router();


router.get('/employees', getallEmplyees)

router.get('/employee/:id', getEmployeeById)


router.post('/employee', createEmployee)

router.put('/employee/:id', updateEmployee)

router.delete('/employee/:id', deleteEmployee)















export default router;