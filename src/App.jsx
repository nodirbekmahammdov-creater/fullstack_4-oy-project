
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import AuthLayout from './layouts/AuthLayout'

// Public pages
import Home from './pages/public/Home'
import Posts from './pages/public/Posts'
import PostDetail from './pages/public/PostDetail'

// Auth pages
import Login from './pages/auth/Login'

// Admin pages
import Dashboard from './pages/admin/Dashboard'
import CreatePost from './pages/admin/CreatePost'

const router = createBrowserRouter([
  // Public routes
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'home',
        element: <Home />
      },
      {
        path: 'posts',
        element: <Posts />
      },
      {
        path: 'postdetail/:id',
        element: <PostDetail />
      },
      {
        path: '*',
        element: <div>404 - Sahifa topilmadi</div>
      }
    ]
  },

  // Admin routes
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: 'dashboard',
        element: <Dashboard />
      },
      {
        path: 'createpost',
        element: <CreatePost />
      }
    ]
  },

  // Login routes
  {
    path: '/login',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Login />
      }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
