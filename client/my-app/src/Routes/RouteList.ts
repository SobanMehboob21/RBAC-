import Login from "../auth/Login";
import Signup from "../auth/Signup";
import { Home } from "../Home";
import { HomePage } from "../HomePage";
import SuperLogin from "../SuperLogin";

import ProtectedRoute from "../components/ProtectedRoute";
import UserPage from "../Pages/UserPage";
import ManagerPage from "../Pages/ManagerPage";
import AdminPage from "../Pages/AdminPage";

import { RouteName } from "./RouteName";

export const RouteList = [ 
  // Public Routes
  { path: RouteName.Home, element: Home },
  { path: RouteName.Signup, element: Signup },
  { path: RouteName.Login, element: Login },
  { path: RouteName.HomePage, element: HomePage },
  { path: RouteName.Superlogin, element: SuperLogin },
  // { path: RouteName.Employer, element: ManagerPage },

  // All Protected Routes under root "/"
  {
    path: "/",
    element: ProtectedRoute,
    children: [
      { path: RouteName.User, element: UserPage },
      { path: RouteName.Manager, element: ManagerPage },
      { path: RouteName.Admin, element: AdminPage },
    ],
  },
];