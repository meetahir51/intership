import React, { useContext } from "react";
import Navbar from "./componet/Navbar";
import Home from "./pages/Home";
import { notecontext } from "./context/DataFetching";
import Aboutpages from "./pages/Aboutpages";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Alltodos from "./pages/Alltodos";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import Layout from "./Layout/Layout";
import DetailsPage from "./pages/DetailsPage";

export default function App() {
  const { mode } = useContext(notecontext);
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        {
          path: "/about",
          element: <Aboutpages />,
        },
        {
          path: "/todos",
          element: <Alltodos />,
        },
        { path: "/details/:id", element: <DetailsPage /> },
      ],
    },
    {
      path: "/Login",
      element: <Login />,
    },
    {
      path: "/Logout",
      element: <Logout />,
    },
  ]);

  return (
    <div className={`backgroundcolor ${mode === "light" ? "for" : "for-dark"}`}>
      <RouterProvider router={router} />
      {/* <Navbar />
      <Home />
      <Aboutpages /> */}
    </div>
  );
}
