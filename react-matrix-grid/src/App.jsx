import React, { useState } from "react";
import "./App.css";

function App() {
  const gridSize = 10;
  const [matrix, setMatrix] = useState(
    Array.from({ length: gridSize }, () => Array(gridSize).fill(0))
  );

  const handleCellClick = (row, col) => {
    setMatrix((prev) =>
      prev.map((r, i) =>
        r.map((val, j) => (i === row && j === col ? 1 - val : val))
      )
    );
  };

  return (
    <div className="App">
      <h1>React Matrix Grid</h1>
      <div className="grid">
        {matrix.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={`cell ${cell ? "active" : ""}`}
              onClick={() => handleCellClick(rowIndex, colIndex)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
