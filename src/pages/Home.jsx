import React from 'react'
import "./Home.css"
import you from "../assets/you.png"
const Home = () => {
  return (
    <>

    <div className='home'>
        <button className='about'>About Us</button>
        <h1>We're Building the Future <br></br>of Creative Education</h1>
        <h6>Skills,mentorship and real project</h6>
        <img src={you} alt='no image'></img>
    </div>
    </>
  )
}

export default Home