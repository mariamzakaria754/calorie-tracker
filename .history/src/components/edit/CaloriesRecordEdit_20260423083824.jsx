import { useState } from "react";
import "./CaloriesRecordEdit.css";
import ClickCounter from "./ClickCounter";

function CaloriesRecordEdit(props) {
  const DEDAULT_VALUE = {
    date: "",
    meal: "",
    content: "",
    calories: 0,
  };
  const [clickCount, setClickCount] = useState(0);
  const [mealRecord, setMealRecord] = useState(DEDAULT_VALUE);

  const onDateChangeHandler = (event) => {
    setMealRecord({
      ...mealRecord,
      date: event.target.value,
    });
  };

  const onMealChangeHandler = (event) => {
    setMealRecord({
      ...mealRecord,
      meal: event.target.value,
    });
  };
  const onContentChangeHandler = (event) => {
    setMealRecord({
      ...mealRecord,
      content: event.target.value,
    });
  };

  const onCaloriesChangeHandler = (event) => {
    setMealRecord({
      ...mealRecord,
      calories: event.target.value,
    });
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();

    props.onFormSubmit(mealRecord);
    setMealRecord(DEDAULT_VALUE);
  };

  let calorieInputStyle={},
  if(mealRecord.calories < 0)
   calorieInputStyle={
  {
                border: "1px solid red",
                backgroundColor: "white",
                color: "red",
              }}


  return (
    <form onSubmit={onSubmitHandler}>
      <label htmlFor="date">Date:</label>
      <input
        type="date"
        id="date"
        onChange={onDateChangeHandler}
        value={mealRecord.date}
      />

      <label htmlFor="meal">Meal:</label>
      <select id="meal" onChange={onMealChangeHandler} value={mealRecord.meal}>
        <option value="Breakfast">Breakfast</option>
        <option value="Lunch">Lunch</option>
        <option value="Dinner">Dinner</option>
        <option value="Snack">Snack</option>
      </select>

      <label htmlFor="content">Content:</label>
      <input
        type="text"
        id="content"
        onChange={onContentChangeHandler}
        value={mealRecord.content}
      />

      <label htmlFor="calories">Calories:</label>
      <input
        type="number"
        id="calories"
        onChange={onCaloriesChangeHandler}
        value={mealRecord.calories}
        style={
          mealRecord.calories < 0
            ? {
                border: "1px solid red",
                backgroundColor: "white",
                color: "red",
              }
            : {}
        }
      />

      <div className="footer">
        <button>Add Record </button>
        <ClickCounter setClickCount={setClickCount} />
      </div>
    </form>
  );
}
export default CaloriesRecordEdit;
