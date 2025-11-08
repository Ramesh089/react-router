import React from 'react'
import Header from './components/header/header'
import Home from './components/home/home'
import About from './components/aboutus/about'
import Contact from './components/contactus/contact'
import Footer from './components/footer/footer'
import { Outlet } from 'react-router'


function root() {
  return (
    <div>
      <Header/>

<Outlet/>

<Footer/> 
    </div>
  )
}

export default root
