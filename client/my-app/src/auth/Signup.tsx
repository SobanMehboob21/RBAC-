import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup(){
  const navigate=useNavigate()
  const [isForm, setIsForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(true);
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
      const res = await axios.post(
        "http://localhost:3000/api/auth/signup",
        isForm,
      );

      console.log("Response:", res.data);

      if (res.data.success) {
        navigate("/login")
        console.log("User created successfully!");
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
    } catch (error: any) {
      console.error(error.response?.data || error.message);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={HandleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="name"
          value={isForm.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="email"
          value={isForm.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="password"
          value={isForm.password}
          onChange={handleChange}
        />
        <button type="submit">submit</button>
      </form>
    </>
  );
};
