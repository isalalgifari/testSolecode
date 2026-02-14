import React, { useState } from "react";
import Square from "./Square";

export default function Board({ rows, cols }) {
  const [knightPos, setKnightPos] = useState([0, 0]);

  const moves = [
    [2, 1], [2, -1], [-2, 1], [-2, -1],
    [1, 2], [1, -2], [-1, 2], [-1, -2],
  ];

  const allowedMoves = moves
    .map(([dx, dy]) => [knightPos[0] + dx, knightPos[1] + dy])
    .filter(([r, c]) => r >= 0 && r < rows && c >= 0 && c < cols);

  const handleClick = (r, c) => {
    const isAllowed = allowedMoves.some(([ar, ac]) => ar === r && ac === c);
    if (isAllowed) setKnightPos([r, c]);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 40px)`,
        margin: "20px auto",
        width: cols * 40,
      }}
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const isKnight = r === knightPos[0] && c === knightPos[1];
          const isAllowed = allowedMoves.some(([ar, ac]) => ar === r && ac === c);
          return (
            <Square
              key={`${r}-${c}`}
              r={r}
              c={c}
              isKnight={isKnight}
              isAllowed={isAllowed}
              onClick={() => handleClick(r, c)}
            />
          );
        })
      )}
    </div>
  );
}
