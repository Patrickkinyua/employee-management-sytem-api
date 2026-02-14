
import express from 'express';
import { createEmployee,getallEmplyees ,getEmployeeById,updateEmployee,deleteEmployee} from '../controllers/employees.controllers.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();


router.get('/employees', authMiddleware, getallEmplyees)

router.get('/employee/:id', authMiddleware, getEmployeeById)


router.post('/employee', authMiddleware, createEmployee)

router.put('/employee/:id', authMiddleware, updateEmployee)

router.delete('/employee/:id', authMiddleware, deleteEmployee)















export default router;