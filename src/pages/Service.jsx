import React, { useState } from "react";

function Service() {
  const [timer, setTimer] = useState(0);
  const [text, setText] = useState("");
  const [color, setColor] = useState("");
  const [open, setOpen] = useState(false);
  function send() {
    setColor(text);
    setText("");
  }
  return (
    <div className="service">
      service
      <h2 style={{ backgroundColor: "red" }}>{timer}</h2>
      <button onClick={() => setTimer(4)}>click</button>
      <h1>{text}</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
      />
      <div
        style={{ width: "200px", height: "150px", backgroundColor: color }}
      ></div>
      <button onClick={() => setColor(send)}> send</button>
      {open && (
        <div
          style={{ width: "250", height: "210px", backgroundColor: "pink" }}
        ></div>
      )}
      <button onClick={() => setOpen(!open)}>{open ? "Close" : "Open"}</button>
    </div>
  );
}

export default Service;
