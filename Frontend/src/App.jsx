
import { createBrowserRouter } from 'react-router-dom'
import './App.css'
import { Button } from './components/ui/button'
import Layout from './components/ui/comp/Layout'
import Navbar from './components/ui/comp/Navbar'
import Home from './pages/user/Home'
import Jobs from './pages/user/jobs'

import { RouterProvider } from 'react-router'
import Login from './pages/user/Login'

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Home/>
    },
    {
      path:"/jobs",
      element:<Jobs/>
     
    },
    {
      path:"/login",
      element:<Login/>
    },

   
  ])
  

  return (
    <>
    <RouterProvider router={router}/>
    

    </>
  )
}

export default App
