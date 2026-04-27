import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import "./index.css";

import { Login } from "@/pages/Login.tsx";
import { MainLayout } from "./layouts/MainLayout";
import { DashBoard } from "./pages/Dashboard";
import { Clientes } from "./pages/Clientes";
import { AuthFilter } from "./middlewares/AuthFilter";


const router = createBrowserRouter([
  {
    path: "*",
    element: <Navigate to="/login" />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <AuthFilter />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "dashboard",
            element: <DashBoard />
          },
          {
            path: "clientes",
            element: <Clientes />
          }
        ]
      }
    ]
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
