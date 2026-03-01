import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import AdminWrapper from "../layout/AdminWrapper";
import Dashboard from "../pages/Dashboard";
import Student from "../pages/Student";
import Home from '../pages/user/Home'


const routes = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/signup",
        element: <Signup />
    },
    {
        path: "/admin/",
        element: <AdminWrapper />,
        children: [
            {
                path: "dashboard",
                element: <Dashboard />
            },
            {
                path: "student",
                element: <Student />
            }
        ]
    }
])
export default routes