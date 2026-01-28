import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RouteList } from "./RouteList";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {RouteList.map((route) => {
          if (route.children) {
            return (
              <Route
                key={route.path}
                path={route.path}
                element={<route.element />}
              >
                {route.children.map((child) => (
                  <Route
                    key={child.path}
                    path={child.path}
                    element={<child.element />}
                  />
                ))}
              </Route>
            );
          }

          return (
            <Route
              key={route.path}
              path={route.path}
              element={<route.element />}
            />
          );
        })}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
