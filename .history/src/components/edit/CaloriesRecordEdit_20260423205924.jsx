import { useState } from "react";
// import "./CaloriesRecordEdit.css";
import styled from "styled-components";

const Form = styled.form`
  background-color: #d4e0ff;
  padding: 20px;
  border-radius: 10px;

  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;

  & label {
    color: #333;
    margin-bottom: 5px;
  }

  & input[type="text"],
  & input[type="number"],
  & input[type="date"],
  & select {
    background-color: #333;
    color: #fff;
    border: none;
    padding: 10px;
    border-radius: 5px;
    width: 100%;
    font-size: 16px;
    box-sizing: border-box;
  }

  & #calories {
    border: ${(props) => (props.caloriesCount < 0 ? "1px solid red" : "none")};
    background-color: ${(props) =>
      props.caloriesCount < 0 ? "white" : "#333"};
    color: ${(props) => (props.caloriesCount < 0 ? "red" : "#fff")};
  }

  /* 🔥 خلي الـ footer ياخد صف كامل */
  & .footer {
    grid-column: 1 / -1;
    display: flex;
    gap: 10px;
  }

  & .footer button {
    flex: 1;
    background-color: white;
    color: #012367;
    border: 3px solid #012367;
    border-radius: 15px;
    padding: 10px;
    cursor: pointer;
  }

  /* 🔥 Mobile */
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;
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

  return (
    <Form caloriesCount={mealRecord.calories} onSubmit={onSubmitHandler}>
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
      />

      <div className="footer">
        <button>Add Record </button>
      </div>
    </Form>
  );
}
export default CaloriesRecordEdit;
