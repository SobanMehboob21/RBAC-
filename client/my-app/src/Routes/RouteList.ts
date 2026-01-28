import Login from "../auth/Login";
import Signup from "../auth/Signup";
import { Home } from "../Home";
import { HomePage } from "../HomePage";
import SuperLogin from "../SuperLogin";
// import EmployerSignup from "../EmployerSignup";
import ProtectedRoute from "../components/ProtectedRoute";
import UserPage from "../Pages/UserPage";
import ManagerPage from "../Pages/ManagerPage";
import AdminPage from "../Pages/AdminPage";

import { RouteName } from "./RouteName";
import ManageDashboard from "../ManageDashboard";
import PendingCheck from "../Pages/Admin/PendingCheck";
import ApprovedCheck from "../Pages/Admin/ApprovedCheck";

export const RouteList = [
  // Public Routes
  { path: RouteName.Home, element: Home },
  { path: RouteName.Signup, element: Signup },
  { path: RouteName.Login, element: Login },
  { path: RouteName.HomePage, element: HomePage },
  { path: RouteName.Employer, element: SuperLogin },
  { path: RouteName.Pending, element: PendingCheck },
  { path: RouteName.Accepted, element: ApprovedCheck },
  // { path: RouteName.ManageDashboard, element: ManageDashboard},
  // //
  // { path: RouteName.Employer, element:EmployerSignup },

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
