import "../components/CalorieRecord.css";
function CalorieRecord() {
  const recordData = new Data(2026, 4, 19);
  const meal = "Breakfast";
  const content = "Eggs + Beans";
  const calories = 340;

  return (
    <ul className="record">
      <li>{recordData.toISOString()}</li>

      <li>{meal}</li>
      <li>{content}</li>
      <li className="record-calories">{calories}</li>
    </ul>
  );
}
export default CalorieRecord;
