import RecordList from "./RecordList";
import styles from "./ListingSection.module.css";

function ListingSection(props) {
  const { allRecords } = props;
  return (
    <>
      <label className={styles["listing-picker-label"]} htmlFor="listingdate">
        Select date:
      </label>
      <input
        className={styles["listing-picker-input"]}
        type="date"
        id="listingdate"
      />
      <RecordList records={allRecords} />
    </>
  );
}
export default ListingSection;
