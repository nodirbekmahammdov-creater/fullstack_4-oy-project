import { createBrowserRouter } from "react-router-dom";
// Layouts
import AdminLayout from "./layouts/AdminLayout";
import AuthLayout from "./layouts/AuthLayout";
import PublicLayout from "./layouts/PublicLayout";

// pages
// admin
import AdminPosts from "./pages/Admin/AdminPosts";
import Creatposts from "./pages/Admin/Creatposts";
import Dashboard from "./pages/Admin/Dashboard";
// auth
import Login from "./pages/Auth/Login";
// public
import Home from "./pages/Public/Home";
import PostDetails from "./pages/Public/PostDetails";
import Posts from "./pages/Public/Posts";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "postDetails/:id",
        element: <PostDetails />,
      },
      {
        path: "posts",
        element: <Posts />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "posts",
        element: <AdminPosts />,
      },
      {
        path: "creat",
        element: <Creatposts />,
      },
      {
        path: "edit/:id",
        element: <Creatposts />,
      },
    ],
  },
]);
