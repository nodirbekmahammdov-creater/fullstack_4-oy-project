import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import AuthLayout from './layouts/AuthLayout'

// Pages
import Home from './pages/public/Home'
import Posts from './pages/public/Posts'
import PostDetail from './pages/public/PostDetail'

import Login from './pages/auth/Login'

import CreatePost from './pages/admin/CreatePost'
import Dashboard from './pages/admin/Dashboard'

const homePaths = ['home', 'public', 'public/home']
const postsPaths = ['posts', 'post', 'public/posts']
const postDetailPaths = [
  'postdetail',
  'postdetail/:id',
  'postdetails',
  'postdetalish',
  'postdetal',
  'post-detail',
  'post-details',
  'post_detail',
  'posts/:id',
  'public/postdetail',
]
const createPostPaths = ['createpost', 'create-post', 'create_post', 'create']

function mapRoutes(paths, element) {
  return paths.map((path) => ({ path, element }))
}

const routes = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      ...mapRoutes(homePaths, <Home />),
      ...mapRoutes(postsPaths, <Posts />),
      ...mapRoutes(postDetailPaths, <PostDetail />),
      { path: '*', element: <div>404 - Sahifa topilmadi</div> },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'dashboard', element: <Dashboard /> },
      ...mapRoutes(createPostPaths, <CreatePost />),
    ],
  },
  {
    path: '/dashboard',
    element: <AdminLayout />,
    children: [{ index: true, element: <Dashboard /> }],
  },
  ...['createpost', 'create-post', 'create_post'].map((path) => ({
    path: `/${path}`,
    element: <AdminLayout />,
    children: [{ index: true, element: <CreatePost /> }],
  })),
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: 'login', element: <Login /> },
    ],
  },
  {
    path: '/login',
    element: <AuthLayout />,
    children: [{ index: true, element: <Login /> }],
  },
])

function App() {
  return <RouterProvider router={routes} />
}

export default App
