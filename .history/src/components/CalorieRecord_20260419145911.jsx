import "../components/CalorieRecord.css";
function CalorieRecord() {
  const recordData = new Data(2026, 4, 19);
  const meal = "Breakfast";
  const content = "Eggs + Beans";
  const calories = 340;

  return (
    <ul className="record">
      <li></li>

      <li></li>
      <li></li>
      <li className="record-calories">340</li>
    </ul>
  );
}
export default CalorieRecord;
