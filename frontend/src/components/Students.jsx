import React, { useState } from 'react';
import axios from 'axios';

const allowedDomains = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: allowedDomains,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL);

  if (url.origin !== allowedDomains) {
    throw new Error('Request to unallowed domain');
  }

  return config;
});

export const Student = () => {

  const [students, setStudents] = useState([]);
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [id, setid] = useState("");

  

  // Update student
  const updatestudent = async (id) => {
    try {
      const response = await api.put(`/users/${id}`, {

        name: name,
        email: email

      });

      setStudents(students.map((student) =>
        student.id === Number(id)
          ? response.data
          : student
      ));

      setid("");
      setname("");
      setemail("");

    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  // Get students
  const getstudents = async () => {
    try {
      const response = await api.get("/users");
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // Add students
  const addstudents = async () => {
    try {
      const response = await api.post("/users", {
        name: name,
        email: email
      });

      setStudents([...students, response.data]);

      setid("");
      setname("");
      setemail("");

    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  return (
    <div className="m-4 max-w-3xl rounded-xl border border-gray-200 bg-white p-8 text-left shadow-sm">
      <p>Students data</p>
      <br/>

      <button onClick={getstudents} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Get Students
      </button>
      <br/>

      <br />

      <input
        type="number"
        placeholder="Enter student ID"
        value={id}
        onChange={(e) => setid(e.target.value)} className="border border-gray-300 rounded px-2 py-1 mr-2"
      />

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setname(e.target.value)} className="border border-gray-300 rounded px-2 py-1 mr-2"
      />

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setemail(e.target.value)} className="border border-gray-300 rounded px-2 py-1 mr-2"
      />
<br/>
<br/>
<div>
      <button onClick={addstudents} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"  >
        Add Student
      </button>

      <button onClick={()=>updatestudent(id)} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded">
        Update Student
      </button>
  </div>   

      <ul className='p-4 m-4'>
        {students.map((student, index) => (
          <li key={index}>
            <p className='font-bold'>id</p>{student.id} -
            <p className='font-bold'>name</p>{student.name} -
            <p className='font-bold'>email</p>{student.email}

            <button onClick={()=>{setname(student.name)}} className="hover:bg-blue-700 text-black font-bold py-2 px-4 rounded">
              Edit
            </button>
            <button onClick={()=>{updatestudent(student.id)}} className="hover:bg-yellow-700 text-black font-bold py-2 px-4 rounded">
              Update
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Student;