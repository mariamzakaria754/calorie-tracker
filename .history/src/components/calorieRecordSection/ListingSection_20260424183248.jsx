import RecordList from "./RecordList";
import styles from "./ListingSection.module.css";

function ListingSection(props) {
  const { allRecords } = props;
  const
  return (
    <>
      <label className={styles["listing-picker-label"]} htmlFor="listingDate">
        Select date:
      </label>
      <input
        className={styles["listing-picker-input"]}
        type="date"
        id="listingDate"
      />
      <RecordList records={allRecords} />
    </>
  );
}
export default ListingSection;
