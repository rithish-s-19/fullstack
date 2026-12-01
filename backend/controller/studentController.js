import Student from "../model/Student.js";

//get all students
export const getStudents=async(req,res)=>{
    const students=await Student.find();
    res.json(students);
}


//get one student
export const getStudent=async(req,res)=>{
    const student =await Student.findById(req.params.id);
    if(!student){
        res.status(404).json({
            "message":"student not found",
        })
    }
    res.status(200).json({student});
}

//add student
export const addStudent=async(req,res)=>{
    const student=await Student.insertOne(req.body);
    res.staus(200).json({
        "message":"student added successfully",
    });
}

//update student
export const updateStudent=async(req,res)=>{
    const student=await Student.findByIdAndUpdate(req.params.id,req.body);
    if(!student){
        return res.status(404).json({
            "message":"student not found",
        })
    }
    res.status(201).json(student);
}

//delete student
export const deleteStudent=async(req,res)=>{
    const student=await Student.findByIdAndDelete(req.params.id);
    if(!student){
        return res.status(404).json({
            "message":"student not found",
        })
    }
    res.status(200).json({
        "message":"student deleted successfully"
    })
}