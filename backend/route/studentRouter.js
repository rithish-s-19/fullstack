import express from "express"
import {
    getStudents,
    getStudent,
    addStudent,
    deleteStudent,
    updateStudent
} from '../controller/studentController.js ';
import validateSchema from "../middleware/validateSchema";

const router=  express.Router();

router.get('/',getStudents)
router.post('/',validateSchema,addStudent)
router.get('/:id',getStudent)
router.put('/:id',validateSchema,updateStudent)
router.delete('/:id',deleteStudent)

export default router;