import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import Home from "./components/Home"
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'
import Navbar from './components/Navbar'
import './App.css'
import { Children } from 'react'

const Layout =()=>(
  <div className='border p-3 m-3 rounded'>
    <Navbar />
    <Outlet/>
  </div>
)

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,  // Navbar will be shared
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "pastes",
        element: <Paste />,
      },
      {
        path: "paste/:id",
        element: <ViewPaste />,
      },
      {
        path: "*",
        element: <h1>Error Page</h1>,
      },
    ],
  },
]);


function App() {
  

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
