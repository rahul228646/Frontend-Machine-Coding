import React, { useEffect, useRef, useState } from "react";
import "./starRating.css";

const MAX_STARS = 5;

const StarRating = () => {
  const [rating, setRating] = useState(0);

  const [hover, setHover] = useState(0);

  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: MAX_STARS }).map((_, index) => (
        <div
          key={index}
          className={`star ${index < (hover || rating) ? "starSelected" : ""}`}
          onMouseEnter={() => setHover(index + 1)}
          onMouseLeave={() => setHover(0)}
          onClick={() => setRating(index + 1)}
        >
          ★
        </div>
      ))}
    </div>
  );
};

export default StarRating;
