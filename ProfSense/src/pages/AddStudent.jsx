import { useState } from "react";
import axios from "axios";

export default function AddStudent() {

  const [form, setForm] = useState({
    emp_id: "",
    name: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    await axios.post("http://localhost/profsense/backend/addUser.php", {
      ...form,
      role: "student"
    });

    alert("Student added!");
  };

  return (
    <div className="p-5">
      <h2>Add Student</h2>

      <input name="emp_id" placeholder="Emp ID" onChange={handleChange} />
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />

      <button on
      Click={submit}>
        Add Student
      </button>
    </div>
  );
}