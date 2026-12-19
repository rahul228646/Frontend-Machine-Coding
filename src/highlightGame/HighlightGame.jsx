import React, { useEffect, useState } from "react";
import { useRef } from "react";

const config = {
  gridSize: 3,
  highlightTime: 1,
  turnTime: 3,
  turns: 10,
  highlightColor: "red",
  scoring: 1,
};

const HighlightGame = () => {
  const [score, setScore] = useState(0);
  const turnsRef = useRef(0);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const turnTimeRef = useRef(null);
  const highlightRef = useRef(null);

  useEffect(() => {
    turnTimeRef.current = setInterval(() => {
      turnsRef.current = turnsRef?.current + 1;
      if (turnsRef.current > config.turns) {
        clearInterval(turnTimeRef.current);
        return;
      }
      const randomIndex = Math.floor(Math.random() * config.gridSize);
      setHighlightIndex(randomIndex);
      highlightRef.current = setTimeout(() => {
        setHighlightIndex(null);
      }, config.highlightTime * 1000);
    }, config.turnTime * 1000);

    ()=>{
        //clean up
    }
  }, []);

  const handleClick = (index) => {
    if (index === highlightIndex) {
      setScore((prev) => prev + config.scoring);
      setHighlightIndex(null);
    }
  };

  return (
    <>
      <div>{`Score : ${score}`}</div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
        }}
      >
        {Array.from({ length: config.gridSize * config.gridSize }).map(
          (_, index) => {
            return (
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background:
                    index === highlightIndex ? config.highlightColor : "white",
                  border: "1px solid black",
                }}
                onClick={() => handleClick(index)}
              ></div>
            );
          },
        )}
      </div>
    </>
  );
};

export default HighlightGame;
