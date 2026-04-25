import RecordList from "./RecordList";
import styles from "./ListingSection.module.css";

function ListingSection(props) {
  const { allRecords } = props;
  return (
    <>
      <label>Select date:</label>
      <input type="date" />
      <RecordList records={allRecords} />
    </>
  );
}
export default ListingSection;
