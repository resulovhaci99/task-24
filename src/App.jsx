import React from 'react'
import Navbar from './Components/Navbar.jsx'
import Header from './Components/Header.jsx'
import PContent from './Components/pcontent.jsx'
import Project from './Components/project.jsx'
import About from './Components/about.jsx'
import Contact from './Components/contact.jsx'
import Location from './Components/location.jsx'
import Footer from './Components/footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <Header/>
      <PContent/>
      <Project/>
      <About/>
      <Contact/>
      <Location/>
      <Footer/>
    </>
  )
}

export default App