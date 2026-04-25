// import "./RecordList.css";
import styled from "styled-components";
import CalorieRecord from "./CalorieRecord";

const List = styled.ul`
  .record-list {
    list-style: none;
    padding: 0;
    border: 1px solid #ccc;
    border-radius: 10px;
  }
  .record-list > li {
    margin: 10px;
  }
`;
function RecordList(props) {
  return (
    <ul className="record-list ">
      {props.records.map(
        (record) =>
          record.calories >= 0 && (
            <li key={record.id}>
              <CalorieRecord
                id={record.id}
                date={record.date}
                meal={record.meal}
                content={record.content}
                calories={record.calories}
                onDelete={props.onDelete}
              />
            </li>
          ),
      )}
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
