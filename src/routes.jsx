import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import React from 'react'
import App from "./App";
import Navbar from "./components/Navbar";


  export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Navbar />,
        children: [
          {
            path: "/",
            element: <App />
          }
        ]
    }
  ]);  

