// import React from "react";

import "./CalorieRecord.css";

import CalorieRecordDate from "./CalorieRecordDate";
import StyleRecordCell from "../common/StyledRecordCell";
const CalorieRecord = (props) => {
  let currentCalories = props.calories;
  const calorieClickHandler = () => {
    console.log("Current Calories Event Fired!");
    currentCalorie = Number(currentCalorie);
    currentCalories += 10;
    console.log({ currentCalories });
  };

  return (
    <ul className="record">
      <li>
        <CalorieRecordDate date={props.date} />
      </li>
      <li>{props.meal}</li>
      <li>{props.content}</li>
      <li className="record-calories" onClick={calorieClickHandler}>
        <StyleRecordCell> {currentCalories}</StyleRecordCell>
      </li>
    </ul>
  );
};
export default CalorieRecord;

/**Variables */
//   const recordDate = new Date(2026, 3, 19);
//   const meal = "Breakfast";
//   const content = "Eggs + Beans";
//   const calories = 340;

/*ReadyUpdates */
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
