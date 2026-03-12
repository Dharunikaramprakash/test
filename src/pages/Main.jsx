import React from 'react'
import "./Main.css"
import study from "../assets/study.jpg"
import work from "../assets/work.png"
import code from "../assets/code.png"
import rect from "../assets/rect.png"
import doubt from "../assets/doubt.jpeg"
import book from "../assets/book.jpg"
const Main = () => {
  return (
    <>
    <div className='main'>
        <h1>Helping Students Build Real Carrers <br></br>Through Technology</h1>
        <h6>Real Skills,Real Experience,Real Carrers</h6>
        <marquee behaviour="scroll" direction="left" scrollamount="10" >
    <img src={work} alt='no image' ></img>
<img src={study} alt='no image' ></img>
<img src={doubt} alt='no image' ></img>
<img src={book} alt='no image' ></img>
        </marquee>

        <h1>The Gap Between Learning <br></br>and Industry</h1>
        <h6>students learn technologies in classrooms,but companies expect experience from day one</h6>

        <div className='line'>
          <img src={rect} alt='no  image' ></img> 
          <img src={code} alt='no image'></img>
            <img src={rect} alt='no image'></img>
          
        </div>
         <img className='image' src={rect} alt='no image'></img>
    </div>
    </>
  )
}

export default Main