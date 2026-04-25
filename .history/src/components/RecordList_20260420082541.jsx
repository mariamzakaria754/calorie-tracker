import "./RecordList.css";

function RecordList(props, index) {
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

      <li className="record-list > li">

 <CalorieRecord
        date={props.records[0].date}
        meal={props.records[0].male}
        content={props.records[0].content}
        calories={props.records[0].calorie}
      />

      </li>
      <li className="record-list > li"></li>
      <li className="record-list > li"></li>
      <li className="record-list > li"></li>

  </ul>
  )

export default RecordList;
