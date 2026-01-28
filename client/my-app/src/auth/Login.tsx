import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [isForm, setIsForm] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsForm({
      ...isForm,
      [e.target.name]: e.target.value,
    });
  };

  const HandleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setIsError(false);

    try {
      // ← Ye teeno cheezein zaroor add karo
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          email: isForm.email.trim(), // trim extra spaces
          password: isForm.password, // direct object bhejo
        },
        {
          headers: {
            "Content-Type": "application/json", // ye zaroor add karo
          },
        },
      );

      // Success
      console.log("Login Success:", res.data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      const role = res.data.user.role;
      if (role === "admin") navigate("/admin");
      else if (role === "manager") navigate("/manager");
      else navigate("/user");
    } catch (error: any) {
      console.error("Login Error:", error.response?.data || error.message);

     
      const msg = error.response?.data?.message || "Invalid email or password";
      alert(msg);
      console.log(msg.error)

      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <form onSubmit={HandleSubmit}>
        <input
          name="email"
          type="email"
          placeholder="email"
          value={isForm.email}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="password"
          value={isForm.password}
          onChange={handleChange}
        />
        <button type="submit">submit</button>
      </form>
    </>
  );
}
