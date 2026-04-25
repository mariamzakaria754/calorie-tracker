// import "./RecordList.css";
import styles from "./RecordList.module.css";
import CalorieRecord from "./CalorieRecord";

function RecordList(props) {
  const deleteRecordHandler = (id) => {
    setRecords((prevRecords) =>
      props.prevRecords.filter((record) => record.id !== id),
    );
  };
  return props.records.length ? (
    <ul className={styles["record-list"]}>
      {props.records.map(
        (record) =>
          record.calories >= 0 && (
            <>
              <li key={record.id} className={styles["list-item"]}>
                <CalorieRecord
                  id={record.id}
                  date={record.date}
                  meal={record.meal}
                  content={record.content}
                  calories={record.calories}
                  onDelete={props.onDelete}
                />
              </li>
              <button className={styles.button} onClick={deleteClickHandler}>
                Delete
              </button>
            </>
          ),
      )}
    </ul>
  ) : (
    <div className={styles.placeholder}>No records found for this date</div>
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
