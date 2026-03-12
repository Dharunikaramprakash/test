import React from 'react'
import "./About.css"
import rect from "../assets/rect.png"

const About = () => {
    const data = [{
        id: 1,
        title: "title1",
        desc: "Code Purple transforms traditional learning into practical career preparation by",
        img: rect,
        btnText: "contact",
        imgTitle: "what we offer",
        imgDesc: ["Access to betrained", "Access to betrained", "Access to betrained", "Access to betrained"]

    }, {
        id: 2,
        title: "title1",
        desc: "Code Purple transforms traditional learning into practical career preparation by",
        img: rect,
        btnText: "contact",
        imgTitle: "what we offer",
        imgDesc: ["Access to betrained", "Access to betrained", "Access to betrained", "Access to betrained"]

    }, {
        id: 3,
        title: "title1",
        desc: "Code Purple transforms traditional learning into practical career preparation by",
        img: rect,
        btnText: "contact",
        imgTitle: "what we offer",
        imgDesc: ["Access to betrained", "Access to betrained", "Access to betrained", "Access to betrained"]

    }, {
        id: 4,
        title: "title1",
        desc: "Code Purple transforms traditional learning into practical career preparation by",
        img: rect,
        btnText: "contact",
        imgTitle: "what we offer",
        imgDesc: ["Access to betrained", "Access to betrained", "Access to betrained", "Access to betrained"]

    },
    ]
    return (
        <>
            <div className='head'>
                <h1>How We Turn Learning Into<br></br>Real Careers</h1>
                <h6>We guide students from learning technology to building<br></br> real-world experience through Projects,mentorship and<br></br> industry exposure</h6>
            </div>
            <div className='box'>
                <div className='box1'>
                    <h2>Intro Statement</h2>
                    <h4>Code Purple transforms traditional learning into practical career preparation by<br></br>combining technology education with real-world exposure</h4>
                </div>
                <div className='box1'>
                    <h2>Practical Learning</h2>
                    <h4>Students work on structured learning programs designed around modern tools,framworks,and development practices used in industry</h4>
                </div>
                <div className='box1'>
                    <h2>Industry Mentorship</h2>
                    <h4>Experienced professionals guide students through practical challenges,sharing insights from real engineering environments</h4>
                </div>
                <div className='box1'>
                    <h2>Career Pathways</h2>
                    <h4>From taining to Internships and placements,students move thriugh a clear pathway designed </h4>
                </div>
            </div>
            <div className='head1'>
                <h1>Three Worlds We Connect</h1>
                <h6>Building a strong ecosystem where education meets industry and opportunities</h6>
            </div>

            {data.map((n, i) => (
                <div className='three'>
                    <div className='ccs'>
                        <h2>{n.title}</h2>
                        <div>{n.desc}</div>
                        <button>{n.btnText}</button>
                    </div>
                    <div className='ccs'>
                        <img src={n.img} alt=" no image"></img>
                        <h3>{n.imgTitle}</h3>
                        <ul>
                            {
                                n.imgDesc.map((d, t) => (


                                    <li>
                                        {d}
                                    </li>




                                ))
                            }
                        </ul>

                    </div>

                </div>
            ))}
        </>
    )
}

export default About