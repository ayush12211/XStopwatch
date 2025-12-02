import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[seconds,setSeconds]=useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const startStopHandler=()=>{
    setIsRunning(prev=>!prev);
  }
  useEffect(() => {
  let interval;

  if (isRunning) {
    interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  }

  return () => {
    clearInterval(interval);
  };
}, [isRunning]);

const resetHandler=()=>{
  setIsRunning(false);
  setSeconds(0);
}





  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formattedSeconds = secs.toString().padStart(2, "0");

  return (
    <>
      <h1>Stopwatch</h1>
      <label htmlFor="">Time:</label>
      <p>{minutes}:{formattedSeconds}</p>

      <button onClick={startStopHandler} >{isRunning?"Stop":"Start"}</button>
      <button onClick={resetHandler} >Reset</button>
    </>
  )
}

export default App
