import React, { useState } from "react";

function Apps() {
  const [bgColor, setBgColor] = useState("white"); // default background
  const [text, setText] = useState("Hello!");      // default text

  const handleClick = () => {
    setBgColor(bgColor === "white" ? "lightblue" : "white"); // toggle bg
    setText(text === "Hello!" ? "You clicked me!" : "Hello!"); // toggle text
  };

  return (
    <div style={{ backgroundColor: bgColor, height: "100vh", textAlign: "center" }}>
      <h1>{text}</h1>
      <button onClick={handleClick}>Change Background & Text</button>
    </div>
  );
}

export default Apps;
