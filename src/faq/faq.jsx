import React, { useRef, useState } from "react";

const data = [
  {
    question: "How many bones does a cat have?",
    answer: "A cat has 230 bones - 6 more than a human",
  },
  {
    question: "How much do cats sleep?",
    answer: "The average cat sleeps 12-16 hours per day",
  },
  {
    question: "How long do cats live",
    answer:
      "Outdoor cats live 5 years on average. Indoor\ncats live 15 years on average.",
  },
];

const FAQ = () => {
  const [expandedState, setExpanded] = useState(
    data.map((_, index) => {
      return { expanded: false };
    }),
  );
  const answerRef = useRef([]);
  console.log();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "20px",
      }}
    >
      {data?.map((faq, index) => {
        return (
          <div
            key={faq.question}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              border: "1px solid",
              padding: "20px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <div
                style={{
                  rotate: expandedState[index]?.expanded ? "180deg" : "90deg",
                  transition: "rotate ease-in 0.1s",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setExpanded((prev) =>
                    prev?.map((item, i) =>
                      i === index ? { expanded: !item.expanded } : item,
                    ),
                  );
                }}
              >
                ↑
              </div>
              <div>{faq?.question}</div>
            </div>
            <div
              ref={(el) => (answerRef.current[index] = el)}
              style={{
                height: expandedState[index].expanded
                  ? `${answerRef.current[index]?.scrollHeight || 0}px`
                  : "0px",
                opacity: expandedState[index].expanded ? 1 : 0,

                transform: expandedState[index].expanded
                  ? "translateY(0)"
                  : "translateY(-10px)",

                overflow: "hidden",

                transition: "all 300ms ease",
              }}
            >
              {faq?.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FAQ;
