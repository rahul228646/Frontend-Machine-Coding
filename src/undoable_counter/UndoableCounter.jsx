import React, { useEffect, useRef, useState } from "react";
import * as styles from "./undoableCounter.module.css";
import HistoryManager from "./historyManager";

const POSITIVE = [1, 10, 100];
const NEGATIVE = [-100, -10, -1];

const ArithmaticBtn = ({ number, action }) => {
  return (
    <button
      onClick={() => {
        action(number);
      }}
    >
      {number}
    </button>
  );
};

const UndoableCounter = () => {
  const [value, setValue] = useState(0);
  const historyManagerRef = useRef(new HistoryManager(value));
  const [diableRedo, setDisableRedo] = useState(true);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!historyManagerRef.current) return;
    setHistory(historyManagerRef.current.historyQueue);
    setDisableRedo(historyManagerRef.current.redoQueue?.length === 0);
  }, [value]);

  const handleArithmatic = (number) => {
    setValue((prev) => {
      const value = prev + number;
      historyManagerRef.current.logAction(prev, number, value);
      return value;
    });
  };

  const handleUndo = () => {
    const { value } = historyManagerRef.current.undoAction();
    setValue(value);
  };

  const handleRedo = () => {
    const { value } = historyManagerRef.current.redoAction();
    setValue(value);
  };

  return (
    <div>
      <div className={styles.undoRedoArea}>
        <button onClick={handleUndo} disabled={history.length === 0}>
          UNDO
        </button>
        <button onClick={handleRedo} disabled={diableRedo}>
          REDO
        </button>
      </div>
      <div className={styles.actionArea}>
        <div className={styles.actionContainer}>
          {NEGATIVE.map((val) => {
            return (
              <ArithmaticBtn number={val} key={val} action={handleArithmatic} />
            );
          })}
        </div>
        <div>{value}</div>
        <div className={styles.actionContainer}>
          {POSITIVE.map((val) => {
            return (
              <ArithmaticBtn number={val} key={val} action={handleArithmatic} />
            );
          })}
        </div>
      </div>
      <div className={styles.historyArea}>
        {history.map(({ number, prev, curr }, index) => {
          return (
            <div className={styles.historyContent} key={index}>
              <div>{number}</div>
              <div>{`(${prev} -> ${curr})`}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UndoableCounter;
