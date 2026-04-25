// import "./RecordList.css";
import styled from "styled-components";
import CalorieRecord from "./CalorieRecord";

const List = styled.ul`

    list-style: none;
    padding: 0;
    border: 1px solid #ccc;
    border-radius: 10px;
  }

`;
const ListItem = styled.li`
  margin: 10px;
`;
function RecordList(props) {
  return (
    <List>
      {props.records.map(
        (record) =>
          record.calories >= 0 && (
            <ListItem key={record.id}>
              <CalorieRecord
                id={record.id}
                date={record.date}
                meal={record.meal}
                content={record.content}
                calories={record.calories}
                onDelete={props.onDelete}
              />
            </ListItem>
          ),
      )}
    </List>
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
