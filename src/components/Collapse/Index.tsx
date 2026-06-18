/* eslint-disable tailwindcss/no-custom-classname */
import type { Dispatch } from "react";
import React from "react";
import ReactMarkdown from "react-markdown";

import DownArrow from "../Icons/DownArrow";

interface CollapseProps {
  question: string;
  answer: string;
  questionClass?: string;
  answerClass?: string;
  containerClass?: string;
  id: number;
  setOpenedId: Dispatch<React.SetStateAction<number | null>>;
  openedId: number | null;
}

const Collapse = ({
  question,
  answer,
  questionClass,
  answerClass,
  containerClass,
  id,
  openedId,
  setOpenedId,
}: CollapseProps) => {
  const handleOpenCollapse = () => {
    if (openedId === id) {
      setOpenedId(null);
    } else {
      setOpenedId(id);
    }
  };

  return (
    <>
      <div className={`overflow-hidden pb-6 md:pb-23px ${containerClass}`}>
        <div
          className={`accordion-toggle flex cursor-pointer flex-row items-center justify-between gap-4 pr-5 ${
            openedId === id ? "bg-base-800 " : "bg-gray-25"
          }`}
          onClick={() => handleOpenCollapse()}
        >
          <div className="max-w-3xl">
            <h5
              className={`p-5 font-Merriweather text-lg font-bold leading-130 ${
                openedId === id ? "text-white" : "text-base-800"
              } md:text-xl ${questionClass}`}
            >
              {question}
            </h5>
          </div>
          <div>
            <DownArrow
              className={`transition-all duration-100 ${
                openedId === id ? "rotate-180 stroke-white" : "stroke-base-800"
              }`}
            />
          </div>
        </div>
        <div
          id={`expand-container-${id}`}
          className="bg-gray-25 expand-container"
        >
          <div
            id={`expand-contract-${id}`}
            className={`expand-contract transition-height h-full px-6 py-5 pb-5 transition-all duration-700 ${
              openedId === id ? "expanded" : "collapsed"
            }`}
          >
            <div
              className={`font-Merriweather text-base font-normal leading-140 text-base-800 md:text-lg ${answerClass}`}
            >
              <ReactMarkdown>{answer}</ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Collapse;
