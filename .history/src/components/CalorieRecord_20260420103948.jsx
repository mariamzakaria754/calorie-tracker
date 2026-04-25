import React from "react";

import "../components/CalorieRecord.css";

import CalorieRecordDate from "./CalorieRecordDate";
import StyleRecordCell from "./StyledRecordCell";
const CalorieRecord = (props) => {
  //   const recordDate = new Date(2026, 3, 19);
  //   const meal = "Breakfast";
  //   const content = "Eggs + Beans";
  //   const calories = 340;

  // return React.createElement(
  //   "ul",
  //   { className: "record" },

  //   React.createElement(
  //     "li",
  //     {},
  //     React.createElement(CalorieRecordDate, { date: props.date }),
  //   ),

  //   React.createElement("li", {}, props.meal),

  //   React.createElement("li", {}, props.content),

  //   React.createElement(
  //     "li",
  //     { className: "record-calories" },
  //     React.createElement(StyleRecordCell, {}, props.calories),
  //   ),
  // );

  return (
    <ul className="record">
      <li>
        <CalorieRecordDate date={props.date} />
      </li>
      <li>{props.meal}</li>
      <li>{props.content}</li>
      <li className="record-calories">
        <StyleRecordCell> {props.calories}</StyleRecordCell>
      </li>
    </ul>
  );
};
export default CalorieRecord;
