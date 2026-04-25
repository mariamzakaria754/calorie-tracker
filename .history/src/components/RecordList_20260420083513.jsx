import "./RecordList.css";
import CalorieRecord from "./CalorieRecord";
function RecordList(props) {
  const records = [
    {
      date: new Date("2022-03-1"),
      meal: "BreakFast",
      content: "Eggs",
      calories: "340",
    },
    {
      date: new Date("2022-03-2"),
      meal: "Lunch",
      content: "chicken",
      calories: "600",
    },
    {
      date: new Date("2022-03-3"),
      meal: "Dinner",
      content: "cheese",
      calories: "200",
    },
    {
      date: new Date("2022-03-4"),
      meal: "Snacks",
      content: "chacolate",
      calories: "500",
    },
  ];
  return (
    <ul className="record-list ">
      <li className="record-list">
        <CalorieRecord
          date={props.records[0].date}
          meal={props.records[0].meal}
          content={props.records[0].content}
          calories={props.records[0].calories}
        />
      </li>
      <li className="record-list ">
        <CalorieRecord
          date={props.records[1].date}
          meal={props.records[1].meal}
          content={props.records[1].content}
          calories={props.records[1].calories}
        />
      </li>
      <li className="record-list ">
        <CalorieRecord
          date={props.records[2].date}
          meal={props.records[2].meal}
          content={props.records[2].content}
          calories={props.records[2].calories}
        />
      </li>
      <li className="record-list ">
        <CalorieRecord
          date={props.records[3].date}
          meal={props.records[3].meal}
          content={props.records[3].content}
          calories={props.records[3].calories}
        />
      </li>
    </ul>
  );
}
export default RecordList;
