import React from "react";
import { useNavigate } from "react-router-dom";

export const HomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div>HomePage</div>
       <button onClick={() => navigate("/Superlogin")} className="d_btn t_btn">
        BECOME AN EMPLOYERR
      </button>
     
    </>
  );
};
