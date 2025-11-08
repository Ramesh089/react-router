import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
// import { Root } from 'postcss'
import Root from './root.jsx'
import Home from './components/home/home.jsx'
import About from './components/aboutus/about.jsx'
import Contact from './components/contactus/contact.jsx'
import User from './components/User/user.jsx'
import User_followers from './components/Instagram/User_followers.jsx'

// const roouter1 = createBrowserRouter([
// {
//   path:"/",
//   element:<Root/>,
//   children : [
  
//     {
//     path :"/about",
//     element :<About/>
//     },
//       {
//     path :"/home",
//     element :<Home/>
//     },
//       {
//     path :"/contact",
//     element :<Contact/>
//     }
//   ]
// }



// ])

const router1 = createBrowserRouter(createRoutesFromElements(
  <Route  path="/" element={<Root/>}>
<Route path="/home" element={<Home/>}/>,
<Route path="/about" element={<About/>}/>
<Route path="/contact" element={<Contact/>}/>
<Route path="user/:id" element={<User/>}/>
<Route path="/instagram" element={<User_followers/>}/>


  </Route>
))

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router1}/>
  </StrictMode>
)
