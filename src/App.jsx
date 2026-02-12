import React from 'react'
import './App.css'
import Header from './Components/Header/Header'
import Hero from './Components/Hero/Hero'
import Blog from './Components/Blog/Blog'
import Card from './Components/Card/Card'
import About from './Components/About/About'
import Admin from './Components/Admin/Admin'
import Login from './Components/Login/Login'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Blog />
      <Card />
      <About />
      <Admin />
      <Login />
      <Footer />
    </div>
  )
}

export default App