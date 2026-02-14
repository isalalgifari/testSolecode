import React, { useState } from "react";

export default function Square({ r, c, isKnight, isAllowed, onClick }) {
  const [hover, setHover] = useState(false);

  const baseColor = (r + c) % 2 === 0 ? "#fff" : "#000";
  let bg = baseColor;

  if (hover) {
    if (isKnight) bg = "red";
    else if (isAllowed) bg = "green";
    else bg = "red";
  }

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        width: 40,
        height: 40,
        backgroundColor: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: isKnight ? "red" : "black",
        fontWeight: isKnight ? "bold" : "normal",
        cursor: "pointer",
        border: "1px solid gray",
      }}
    >
      {isKnight ? "K" : ""}
    </div>
  );
}
