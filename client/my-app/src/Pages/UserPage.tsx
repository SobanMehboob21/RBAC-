import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";

interface User {
  email: string;
  role: string;
  name?: string;
}

const UserPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      try {
        const parsedUser: User = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error parsing user from localStorage", error);
      }
    }
  }, []);

  return (
    <>
      <h1>Welcome {user?.role === "manager" ? "Manager" : "Normal User"}</h1>

      {user?.role !== "manager" && (
        <button onClick={() => navigate("/employer")}>
          Become an employer
        </button>
      )}
      {user?.role === "manager" && (
        <button
       
          onClick={() => navigate("/manager")}
        >
          Managerial Role
        </button>
      )}

      <p>Standard user content here...</p>
    </>
  );
};

export default UserPage;
