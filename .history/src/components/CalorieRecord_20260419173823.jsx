import "../components/CalorieRecord.css";
function CalorieRecord(props) {
  //   const recordDate = new Date(2026, 3, 19);
  //   const meal = "Breakfast";
  //   const content = "Eggs + Beans";
  //   const calories = 340;

  const dateRecord = props.date.toLocaleString({ month: "long" });

  return (
    <ul className="record">
      <li>
        {/* {props.date.toLocaleDateString()} */}
        <div>{month}</div>
        <div>{day}</div>
        <div>{year}</div>
      </li>

      <li>{props.meal}</li>
      <li>{props.content}</li>
      <li className="record-calories">{props.calories}</li>
    </ul>
  );
}
export default CalorieRecord;
