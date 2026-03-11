import React from "react";
import {createBrowserRouter} from 'react-router'
import Lognin from "./features/auth/pages/Login"
import Register from "./features/auth/pages/Register"

export const router = createBrowserRouter([
    {
        path:"login",
        element:<Lognin />
    },
    {
        path:"register",
        element:<Register />
    }
])