import RecordList from "./RecordList";

function ListingSection(props) {
  const { allRecords } = props;
  return (
    <RecordList records={allRecords}>
      <>
        <label>Select date:</label>
        <input type="date" />
      </>
    </RecordList>
  );
}
export default ListingSection;
