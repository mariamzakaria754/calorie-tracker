import RecordList from "./RecordList";
import styles from "./ListingSection.module.css";
import { useState } from "react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
function ListingSection(props) {
  const { allRecords } = props;
  const [currentDate, setCurrentDate] = useState(new Date());
  const dateChangeHandler = (event) => {
    setCurrentDate(new Date(event.target.value));
  };
  const dateFilter = (record) => {
    // return (
    //   record.date.getDate() === currentDate.getDate() &&
    //   record.date.getMonth() === currentDate.getMonth() &&
    //   record.date.getFullYear() === currentDate.getFullYear()
    // );
    return (
      record.date.getDate() === currentDate.getDate() &&
      record.date.getMonth() === currentDate.getMonth() &&
      record.date.getFullYear() === currentDate.getFullYear()
    );
  };
  return (
    <>
      <label className={styles["listing-picker-label"]} htmlFor="listingDate">
        Select date:
      </label>
      <input
        className={styles["listing-picker-input"]}
        type="date"
        id="listingDate"
        value={currentDate.toISOString().split("T")[0]}
        onChange={dateChangeHandler}
      />
      <RecordList records={allRecords.filter(dateFilter)} />
    </>
  );
}
export default ListingSection;
