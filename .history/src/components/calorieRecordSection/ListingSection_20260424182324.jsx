import RecordList from "./RecordList";
import styles from "./ListingSection.module.css";

function ListingSection(props) {
  const { allRecords } = props;
  return (
    <>
      <label className={styles["listing-picker-label"]}>Select date:</label>
      <input className={styles["listing-picker-input"]} type="date" />
      <RecordList records={allRecords} />
    </>
  );
}
export default ListingSection;
