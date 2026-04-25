import styles from "./CalorieRecordDate.module.css";
import StyledRecordCell from "../common/StyledRecordCell";

function CalorieRecordDate(props) {
  const month = props.date.toLocaleString("default", { month: "long" });
  const date = new Date(props.date);
  const day = date.getDate();
  const year = date.getFullYear();

  return (
    <StyledRecordCell>
      <div className={styles["record-date-month"]}>{month}</div>
      <div className={styles["record-date-day"]}>{day}</div>
      <div className={styles["record-date-year"]}>{year}</div>
    </StyledRecordCell>
  );
}
export default CalorieRecordDate;
//   const dateRecord = props.date.toLocaleString();
//   const formattedDate = props.date.toLocaleDateString("default", {
//     month: "long",
//     day: "numeric",
//     year: "numeric",
//   });
