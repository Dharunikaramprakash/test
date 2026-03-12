import React from 'react'
import Nav from './pages/Nav'
import "./App.css"
import Home from './pages/Home'
import Main from './pages/Main'
import About from './pages/About'
import Learn from './pages/Learn'
const App = () => {
  return (
    <>
    <Nav />
    <Home />
    <Main/>
    <About />
    <Learn/>
    </>
  )
}

export default App