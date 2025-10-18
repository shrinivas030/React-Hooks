import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

const [color, setColor] = useState(""); // initial body color

  
    document.body.style.backgroundColor = color;
 

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setColor(perv=>(perv==="red"?"blue":"red"))} 
      style={{ background:color==="red"?"blue":"red", borderRadius:'20px'}}>Change to {color}</button>
    </div>
  );
}


export default App
