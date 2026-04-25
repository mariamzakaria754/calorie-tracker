import "./CaloriesRecordEdit.css";

function caloriesRecordEdit() {
  return (
    <form>
      <label>Date:</label>
      <input type="date" />
      <label>Meal:</label>
      <select>
        <option value="Breakfast">Breakfast</option>
        <option value="Lunch">Lunch</option>
        <option value="Dinner">Dinner</option>
        <option value="Snack">Snack</option>
      </select>

      <label>Content:</label>
      <input type="text" />

      <label>Calories:</label>
      <input type="number" />

      <div className="footer">
        <button>Add Record </button>
      </div>
    </form>
  );
}
export default caloriesRecordEdit;
