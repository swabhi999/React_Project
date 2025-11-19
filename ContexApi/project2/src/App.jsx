import { useState } from "react";
import "./App.css";
import { useCallback, useEffect} from "react";
import { useRef } from "react";

function App() {
  const [length, setLenth] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charaterAllowed, setCharaterAllowed] = useState(false);
  const [password, setPassword] = useState(" ");
  const passwordRef = useRef(null);

  const paswordGenerator = useCallback(() => {
    let pass = " ";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str = str + "123456789";
    if (charaterAllowed) str = str + "!@#$%^&*";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    console.log(pass);
    setPassword(pass);
  }, [length, numberAllowed, charaterAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    password.current?.selselectionrange(0,50)
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    paswordGenerator();
  }, [length, numberAllowed, charaterAllowed, paswordGenerator]);
  useEffect(() => {
    console.log("Runs only ONCE (on mount)");
  }, []);

  return (
    <>
      <div className="container">
        <h1 className="title">Password Generator</h1>
        <div className="inout-field">
          <input
            type="text"
            value={password}
            readOnly
            placeholder="Password Generator"
            className="input"
            ref={passwordRef}
          />
          <button onClick={copyPasswordToClipboard}>Copy</button>
        </div>
        <div className="input-field">
          <div className="input-div">
            <input
              style={{ marginRight: "10px", width: "100px" }} // custom styling for percesion
              className="input-card"
              type="range"
              value={length}
              min={8}
              max={50}
              onChange={(e) => {
                setLenth(e.target.value);
              }}
            />
            <label> Length:{length}</label>
          </div>
          <div className="input-div">
            <input
              className="input-card"
              type="checkbox"
              checked={numberAllowed}
              onChange={(e) => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label>Numbers</label>
          </div>
          <div className="input-div">
            <input
              className="input-card"
              type="checkbox"
              checked={charaterAllowed}
              onChange={(e) => {
                setCharaterAllowed((prev) => !prev);
              }}
            />
            <label> Character</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
