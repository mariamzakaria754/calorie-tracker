import "./CaloriesRecordEdit.css";

function caloriesRecordEdit() {
  const onSubmitHandler = (event) => {
    event.preventDefault();
    console.log(
      { date: date.event.target[0].value
        meal: meal.event.target[1].value
       },

    );
  };
  return (
    <form onSubmit={onSubmitHandler}>
      <label htmlFor="date">Date:</label>
      <input type="date" name="date" id="date" />
      <label htmlFor="meal">Meal:</label>
      <select name="meal" id="meal">
        <option value="Breakfast">Breakfast</option>
        <option value="Lunch">Lunch</option>
        <option value="Dinner">Dinner</option>
        <option value="Snack">Snack</option>
      </select>

      <label htmlFor="content">Content:</label>
      <input type="text" name="content" id="content" />

      <label htmlFor="calories">Calories:</label>
      <input type="number" name="calories" id="calories" />

      <div className="footer">
        <button>Add Record </button>
      </div>
    </form>
  );
}
export default caloriesRecordEdit;
