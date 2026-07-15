import accordionData from "./data";
import { useState } from "react";
import "./styles.css";

export const Accordion = () => {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);
  function handleSingleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }
  function handleMultiSelection(getCurrentId) {
    let copyMultiple = [...multiple];
    const findIndexOfCurrent = copyMultiple.indexOf(getCurrentId);
    if (findIndexOfCurrent === -1) {
      copyMultiple.push(getCurrentId);
    } else {
      copyMultiple.splice(findIndexOfCurrent, 1);
    }
    setMultiple(copyMultiple);
  }
  return (
    <div className="container">
      <button onClick={() => setMultiSelection(!enableMultiSelection)}>
        Enable Multi Selection
      </button>
      <div className="accordian">
        {accordionData && accordionData.length > 0 ? (
          accordionData.map((data, index) => (
            <div className="item" key={index}>
              <div
                onClick={
                  enableMultiSelection
                    ? () => handleMultiSelection(data.id)
                    : () => handleSingleSelection(data.id)
                }
                className="title"
              >
                <h3>{data.title}</h3>
                <span>+</span>
              </div>
              {enableMultiSelection
                ? multiple.includes(data.id) && (
                    <div className="content">{data.content}</div>
                  )
                : selected === data.id && (
                    <div className="content">{data.content}</div>
                  )}
            </div>
          ))
        ) : (
          <div>No data found</div>
        )}
      </div>
    </div>
  );
};
