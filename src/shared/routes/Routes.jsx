import { createBrowserRouter } from "react-router";
import About from "../../components/About";
import Contact from "../../components/Contact";
import MainLayout from "../../Layout/MainLayout";
import App from "../../App";
import Tasks from "../../components/Tasks";
import Completed from "../../components/Completed";
import Home from "../../components/Home";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/tasks",
        element: <Tasks />,
      },
      { 
        path: "/completed",
        element: <Completed />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);
