import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("white");
  const [r, setR] = useState(0);
  const [g, setG] = useState(0);
  const [b, setB] = useState(0);


  useEffect(() => {
    setR(Math.floor(Math.random() * 256));
    setG(Math.floor(Math.random() * 256));
    setB(Math.floor(Math.random() * 256));
  },[]);


  useEffect(() => {
      setInterval(() => {
      setR(prevR=>(prevR+1)%256);
      setG(prevG=>(prevG+1)%256);
      setB(prevB=>(prevB+1)%256);
    }, 500); 
  }, []);
  

useEffect(() => {
  
  setColor(`rgb(${r}, ${g}, ${b})`);
  document.body.style.backgroundColor = color;
}, [r, g, b]);

  return <h1>The background is {color}</h1>;
}


export default App
