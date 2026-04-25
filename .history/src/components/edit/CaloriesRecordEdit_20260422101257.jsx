import { useState } from "react";
import "./CaloriesRecordEdit.css";
import ClickCounter from "./ClickCounter";

function CaloriesRecordEdit() {
  const [clickCount, setClickCount] = useState(0);

  const [mealRecord, setMealRecord] = useState({});

  const onDateChangeHandler = () => {
    setMealRecord({
      ...mealRecord,
      date: event.target.value,
    });
  };

  const onMealChangeHandler = () => {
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
    console.log(event.target.value);
  };

  const onCaloriesChangeHandler = () => {
    setMealRecord({
      ...mealRecord,
      calories: event.target.value,
    });
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    console.log({
      mealRecord,
    });

    setMealRecord({
      deta: "",
      meal: "",
      content: "",
      calories: "",
    });
  };
  return (
    <form onSubmit={onSubmitHandler}>
      <div>
        <label>I got clicked {clickCount} times</label>
      </div>
      <label htmlFor="date">Date:</label>

      <input
        type="date"
        id="date"
        onChange={onDateChangeHandler}
        value={mealRecord.deta}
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
      />

      <div className="footer">
        <button>Add Record </button>
        <ClickCounter setClickCount={setClickCount} />
      </div>
    </form>
  );
}
export default CaloriesRecordEdit;
