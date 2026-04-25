import "./RecordList.css";
import CalorieRecord from "./CalorieRecord";
function RecordList(props) {
  return (
    <ul className="record-list ">
      {props.records.map((record) => (
        <li key={record.id}>
          <CalorieRecord
            date={record.date}
            meal={record.meal}
            content={record.content}
            calories={record.calories}
          />
          <button onClick={() => props.onDelete(record.id)}>Delete</button>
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
