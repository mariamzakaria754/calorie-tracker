// import React from "react";
import { useState } from "react";
import "./CalorieRecord.css";
import CalorieRecordDate from "./CalorieRecordDate";
import StyleRecordCell from "../common/StyledRecordCell";
const CalorieRecord = (props) => {
  const deleteClickHandler = (record) => {
    props.onDelete(record.id);
  };
  // const [currentCalories, setCurrentCalories] = useState(props.calories);
  //  const calorieClickHandler = () => {
  //    console.log("Current Calories Event Fired!");

  //    setCurrentCalories(Number(currentCalories) + 10);
  //  };

  if (props.calories < 0) {
    return null;
  }
  return (
    <ul className="record">
      <li>
        <CalorieRecordDate date={props.date} />
      </li>

      <li>{props.meal}</li>
      <li>{props.content}</li>
      <li className="record-calories">
        <StyleRecordCell>{props.calories}</StyleRecordCell>
      </li>
      <button onClick={() => deleteClickHandler(record)}>Delete</button>
    </ul>
  );
};

export default CalorieRecord;

// استخدام ال if statement  قبل ال return
// let recordContent = (
//   <>
//     <li>{props.meal}</li>
//     <li>{props.content}</li>
//   </>
// );
// if (props.calories < 0) {
//   recordContent = (
//     <>
//       <li></li>
//       <li>Invalid Calories</li>
//     </>
//   );
// }

// Tarnary Expression
// {
//   props.calories < 0 ? (
//     <>
//       <li></li>
//       <li>Invalid Calories</li>
//     </>
//   ) : (
//     <>
//       <li>{props.meal}</li>
//       <li>{props.content}</li>
//     </>
//   );
// }

//How Component Function excuted

//  let currentCalories = props.calories;
//  const calorieClickHandler = () => {
//    console.log("Current Calories Event Fired!");

//    currentCalories = +10;
//    console.log({ currentCalories });
//  };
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
