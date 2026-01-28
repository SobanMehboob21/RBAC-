import React from "react";

import { useNavigate } from "react-router-dom";


export const Home = () => {
  
const navigate = useNavigate();
  return (
    <>
      <button onClick={() => navigate("/login")} className="d_btn t_btn">
        login
      </button>
      <button onClick={() => navigate("/signup")} className="d_btn">
        sign up
      </button>
    </>
  );
};
