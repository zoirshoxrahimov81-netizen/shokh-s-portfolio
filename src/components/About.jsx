import React from 'react'
import zoirshakh from "../assets/shokh.jpg"
import zoirsghakh from "../assets/shoh.jpg"
import zoirshokh from "../assets/zoirshakh.jpg"
import meeee from "../assets/meeee.jpg"
import sal from "../assets/12345sal.jpg"

import video from "../assets/vd01.mp4"
import video02 from "../assets/vd02.mp4"
import video03 from "../assets/vd03.mp4"
import video04 from "../assets/vd04.mp4"
import video05 from "../assets/vd05.mp4"
import video06 from "../assets/vd06.mp4"
import "../style/About.css"
function About() {
  return (
<>
<div className="bout">

<h1>About Me</h1>

<p>I am 15 years old and currently live in Namangan. Despite my young age, I have a strong passion for IT and have been actively learning programming. I focus not only on theoretical knowledge but also on practical experience, applying what I learn through small projects and exercises.

I understand that technology is constantly evolving, which motivates me to continuously improve my skills and learn new things. In my free time, I enjoy playing football, which helps me develop teamwork, discipline, and determination. My main goal is to become a skilled, professional, and in-demand IT developer in the future.</p>
</div>
<h1>My Images</h1>
<div className="myImages">
    <img src={zoirsghakh} alt="" />
    <img src={zoirshakh} alt="" />
    <img src={zoirshokh} alt="" />
    <img src={sal} alt="" />
</div>

      <h1 className="section-title">My Videos</h1>
      <div className="myVideos">
        <video src={video} controls />
        <video src={video02} controls />
        <video src={video03} controls />
        <video src={video04} controls />
        <video src={video05} controls />
        <video src={video06} controls />
      </div>
</>
  )
}

export default About
