import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // call your backend signup API
      const response = await axios.post("http://localhost:8080/api/auth/signup", formData);
      console.log("Signup success:", response.data);

      // redirect to login page after successful signup
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error.response?.data || error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" placeholder="Password" type="password" onChange={handleChange} required />
      <button type="submit">Signup</button>
    </form>
  );
}

export default Signup;
