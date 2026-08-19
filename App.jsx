import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import Rightbar from './Components/Rightbar'
import Post from './Components/Post'
import { data, data2 } from './Data'



const App = () => {

  const [bgColor, setBgColor] = useState("#232D3f")
  const [color, setColor] = useState("white")
  const [toggle, setToggle] = useState(true)

  const toggleButton = () => {
    setToggle(!toggle);
    if(toggle){
      setBgColor("rgb(255,255,255");
      setColor("black")
      document.querySelector("body").style.backgroundColor = "#cbc5c5"
    } else {
      setBgColor("#232D3f");
      setColor("white");
      document.querySelector('body').style.backgroundColor = "black"
    }
  }

  return (
    <>
      <Navbar bgColor={bgColor} color={color} toggleButton={toggleButton} toggle={toggle}/>

      <div className="container">
        <div className="sidebar"><Sidebar bgColor={bgColor} color={color} /></div>
        <div className="post">
         {data.map((d) =>
          <Post key={d.id} data={d} bgColor={bgColor} color={color} />
         )}
       
        </div>
        <div className="rightbar">
          {data2.map((d2)=> 
            <Rightbar key={d2.id} data={d2} bgColor={bgColor} color={color} />)}
       </div>
      </div>
    </>
  )
}

export default App