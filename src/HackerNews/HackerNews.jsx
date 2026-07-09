import React, { useEffect, useRef, useState } from "react";
import { HackerNewsController, HackerNewsEvents } from "./HackerNewsController";

const HackerNews = () => {
  const [jobDetails, setJobDetails] = useState([]);
  const [showLoadMore, setShowLoadMore] = useState(false);
  const controllerRef = useRef(new HackerNewsController());

  useEffect(() => {
    const controller = controllerRef.current;
    controller.init();
    const jdUnsub = controller.subscribe(HackerNewsEvents.UPDATE_JD, (jds) => {
      setJobDetails([...jds]);
    });
    const loadMoreUnSub = controller.subscribe(
      HackerNewsEvents.SHOW_MORE,
      (val) => {
        setShowLoadMore(val);
      },
    );

    return () => {
      jdUnsub();
      loadMoreUnSub();
    };
  }, []);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "flex-start",
          paddingBottom: "20px",
        }}
      >
        {jobDetails.map((detail) => {
          return <div key={detail.id}>{detail.title}</div>;
        })}
      </div>
      {showLoadMore && (
        <button
          onClick={() => {
            controllerRef.current.fetchJobDetails();
          }}
        >
          Show More
        </button>
      )}
    </div>
  );
};

export default HackerNews;
