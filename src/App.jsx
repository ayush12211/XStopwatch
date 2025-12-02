import { useState, useEffect } from "react";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const startStopHandler = () => {
    setIsRunning((prev) => !prev);
  };

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const resetHandler = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  // Format minutes & seconds
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formattedSeconds = secs.toString().padStart(2, "0");

  return (
    <div>
      <h1>Stopwatch</h1>

     
      <p>Time: {minutes}:{formattedSeconds}</p>

      <button type="button" onClick={startStopHandler}>
        {isRunning ? "Stop" : "Start"}
      </button>

      <button type="button" onClick={resetHandler}>
        Reset
      </button>
    </div>
  );
}

export default App;
