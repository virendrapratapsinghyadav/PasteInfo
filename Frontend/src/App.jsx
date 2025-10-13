import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./components/Home"
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'
import Navbar from './components/Navbar'
import './App.css'
import User from './components/user/user'

const router = createBrowserRouter([
  {
    path:"/",
    element:<div>
      <Navbar/>
      <Home/>
    </div>
  },
  {
    path:"/pastes",
    element: <div>
      <Navbar/>
      <Paste/>
    </div>
  },
  {
    path:"/paste/:id",
    element: <div>
      <Navbar/>
      <ViewPaste/>
    </div>
  },
  {
    path:"/*",
    element:<h1>Error Page</h1>
  },
])

function App() {
  

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
