import "../components/CalorieRecord.css";
import CalorieRecordDate from "./CalorieRecordDate";
function CalorieRecord(props) {
  //   const recordDate = new Date(2026, 3, 19);
  //   const meal = "Breakfast";
  //   const content = "Eggs + Beans";
  //   const calories = 340;

  return (
    <ul className="record">
      <li>
        <CalorieRecordDate data={props.date}></CalorieRecordDate>
      </li>

      <li>{props.meal}</li>
      <li>{props.content}</li>
      <li className="record-calories">{props.calories}</li>
    </ul>
  );
}
export default CalorieRecord;
