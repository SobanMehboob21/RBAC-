
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute: React.FC = () => {
  const location = useLocation();
  const userJson = localStorage.getItem("user");

  if (!userJson) {
    return <Navigate to="/login" replace />;
  }

  const user = JSON.parse(userJson);
  const currentPath = location.pathname; 

  // Define allowed roles for each path
  const roleAccess: Record<string, string[]> = {
    "/admin": ["admin"],
    "/manager": ["manager", "admin"],
    "/users": ["user", "manager", "admin"],
   
  };

  // Find required roles for current path
  const requiredRoles = Object.keys(roleAccess).find(path => 
    currentPath.startsWith(path)
  );

  if (requiredRoles && !roleAccess[requiredRoles].includes(user.role)) {
    return <Navigate to="/homepage" replace />;
  }

  // All good → show page
  return <Outlet />;
};

export default ProtectedRoute;