import "./RecordList.css";
import CalorieRecord from "./CalorieRecord";
function RecordList(props) {
  return (
    <ul className="record-list ">
      {props.records.map((record) => (
        <li>
          <CalorieRecord
            date={props.record.date}
            meal={props.record.meal}
            content={props.record.content}
            calories={props.record.calories}
          />
        </li>
      ))}
    </ul>
  );
}

export default RecordList;

// {
//   props.records.map((item, index) => (
//     <li key={index}>
//       <CalorieRecord
//         date={item.date}
//         meal={item.meal}
//         content={item.content}
//         calories={item.calories}
//       />
//     </li>
//   ));
// }
