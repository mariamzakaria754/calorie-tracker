import RecordList from "./RecordList";
import styles from "./ListingSection.module.css";
import { useState } from "react";

function ListingSection(props) {
  const { allRecords } = props;
  const [currentDate, setCurrentDate] = useState(new Date());
  return (
    <>
      <label className={styles["listing-picker-label"]} htmlFor="listingDate">
        Select date:
      </label>
      <input
        className={styles["listing-picker-input"]}
        type="date"
        id="listingDate"
        value={currentDate}
      />
      <RecordList records={allRecords} />
    </>
  );
}
export default ListingSection;
