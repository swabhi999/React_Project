import { useState } from "react";
import Apps from "./child";
import "./App.css";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <div className="container" style={{ backgroundColor: color }}>
      <div className="card">
        <button
          onClick={() => setColor("red")}
          style={{ backgroundColor: "red" }}
        >
          Red
        </button>

        <button
          onClick={() => setColor("yellow")}
          style={{ backgroundColor: "yellow" }}
        >
          Yellow
        </button>
        <button
          onClick={() => setColor("white")}
          style={{ backgroundColor: "white", border: "1px solid black" }}
        >
          white
        </button>
        <button
          onClick={() => setColor("green")}
          style={{ backgroundColor: "green" }}
        >
          Green
        </button>
        <button
          onClick={() => setColor("blue")}
          style={{ backgroundColor: "blue" }}
        >
          Blue
        </button>
        <button
          onClick={() => setColor("purple")}
          style={{ backgroundColor: "purple" }}
        >
          Purple
        </button>
        <button
          onClick={() => setColor("orange")}
          style={{ backgroundColor: "orange" }}
        >
          Orange
        </button>
        <button
          onClick={() => setColor("black")}
          style={{ backgroundColor: "black", color: "white" }}
        >
          Black
        </button>
      </div>

      {/* <Apps/> */}
    </div>
  );
}

export default App;
