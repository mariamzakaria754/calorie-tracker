import { useState } from "react";
import "./CaloriesRecordEdit.css";

function CaloriesRecordEdit() {
  const [maxCalories, setMaxCalories] = useState(0);
  const [dateValue, setDateValue] = useState();
  const [mealValue, setMealValue] = useState();
  const [contentValue, setContentValue] = useState();
  const [caloriesValue, setCaloriesValue] = useState();
  const [mealRecord, setMealRecord] = useState({});

  const onDateChangeHandler = () => {
    setMealRecord({
      ...mealRecord,
      date: event.target.value,
    });
  };
  const onDateChangeHandler = () => {
    setMealRecord({
      ...mealRecord,
      meal: event.target.value,
    });
  };
  const onMealChangeHandler = () => {
    setMealValue({
       ...mealRecord,
      event.target.value});
  };
  const onContentChangeHandler = () => {
    setContentValue(event.target.value);
  };
  const onCaloriesChangeHandler = () => {
    setCaloriesValue(event.target.value);
    if (maxCalories < event.target.value) {
      setMaxCalories(event.target.value);
    }
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    console.log({
      dateValue,
      mealValue,
      contentValue,
      caloriesValue,
    });
  };
  return (
    <form onSubmit={onSubmitHandler}>
      <label>maxCalories={maxCalories}</label>
      <label htmlFor="date">Date:</label>
      <input type="date" name="date" id="date" onChange={onDateChangeHandler} />
      <label htmlFor="meal">Meal:</label>
      <select name="meal" id="meal" onChange={onMealChangeHandler}>
        <option value="Breakfast">Breakfast</option>
        <option value="Lunch">Lunch</option>
        <option value="Dinner">Dinner</option>
        <option value="Snack">Snack</option>
      </select>

      <label htmlFor="content">Content:</label>
      <input
        type="text"
        name="content"
        id="content"
        onChange={onContentChangeHandler}
      />

      <label htmlFor="calories">Calories:</label>
      <input
        type="number"
        name="calories"
        id="calories"
        onChange={onCaloriesChangeHandler}
      />

      <div className="footer">
        <button>Add Record </button>
      </div>
    </form>
  );
}
export default CaloriesRecordEdit;
