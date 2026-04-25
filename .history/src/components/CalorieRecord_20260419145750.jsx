import "../components/CalorieRecord.css";
function CalorieRecord() {
  const recordData = new Data(2026, 4, 19);

  return (
    <ul className="record">
      <li>April 6, 2026</li>

      <li>Breakfast</li>
      <li>Eggs + Beans</li>
      <li className="record-calories">340</li>
    </ul>
  );
}
export default CalorieRecord;
