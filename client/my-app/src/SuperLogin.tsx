import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SuperLogin = () => {
  const navigate=useNavigate()
  const [isForm, setIsForm] = useState({
    name: "",
    objective: "",
    message: "",
  });
  const HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsForm({
      ...isForm,
      [e.target.name]: e.target.value,
    });
  };

  const HandleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:3000/api/request/manager-request",
        isForm,
        {
          headers: {
          
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("Success:", res.data);
      if(res.status==200){
        navigate("/user")
      }
    } catch (error: any) {
      console.log(error, "error in super login");
    }
  };

  return (
    <>
      <h1>manager details</h1>
      <form onSubmit={HandleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={isForm.name}
          onChange={HandleChange}
        />

        <input
          type="text"
          name="objective"
          placeholder="Objective"
          value={isForm.objective}
          onChange={HandleChange}
        />

        <input
          type="text"
          name="message"
          placeholder="Message"
          value={isForm.message}
          onChange={HandleChange}
        />

        <button type="submit">Submit Request</button>
      </form>
    </>
  );
};

export default SuperLogin;
