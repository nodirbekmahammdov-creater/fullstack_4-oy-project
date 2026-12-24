import { createRoot } from 'react-dom/client'
import './index.css'
import { routes } from './App.jsx';
import { ToastContainer } from 'react-toastify';
import { RouterProvider } from 'react-router-dom';
createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router={routes}/>    
    <ToastContainer autoClose={3000} position='top-center' />
  </>,
)
