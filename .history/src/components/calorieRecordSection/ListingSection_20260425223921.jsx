import RecordList from "./RecordList";
import styles from "./ListingSection.module.css";
import { useState } from "react";
import { getDateFromString } from "../../utils";

function ListingSection(props) {
  const { allRecords } = props;
  const [currentDate, setCurrentDate] = useState(new Date());

  const dateChangeHandler = (event) => {
    console.log({ dateChange: event.target.value });

    setCurrentDate(getDateFromString(event.target.value));
  };

  console.log({ currentDate, allRecords });
  const dateFilter = (record) => {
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
      <RecordList
        records={allRecords.filter(dateFilter)}
        onDelete={props.onDelete}
      />
    </>
  );
}
export default ListingSection;
