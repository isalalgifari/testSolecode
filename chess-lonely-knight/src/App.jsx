import React, { useState } from "react";
import Board from "./Board";

export default function App() {
  const [rows, setRows] = useState(8);
  const [cols, setCols] = useState(8);
  const [generate, setGenerate] = useState(false);

  const handleGenerate = () => {
    if (rows >= 1 && rows <= 100 && cols >= 1 && cols <= 100) {
      setGenerate(!generate);
    } else {
      alert("Row dan Column harus antara 1 - 100");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Chess Lonely Knight</h1>
      <div>
        <label>Row </label>
        <input
          type="number"
          value={rows}
          onChange={(e) => setRows(parseInt(e.target.value))}
        />
        <label> Column </label>
        <input
          type="number"
          value={cols}
          onChange={(e) => setCols(parseInt(e.target.value))}
        />
        <button onClick={handleGenerate}>Generate Board</button>
      </div>
      <Board key={generate} rows={rows} cols={cols} />
    </div>
  );
}
