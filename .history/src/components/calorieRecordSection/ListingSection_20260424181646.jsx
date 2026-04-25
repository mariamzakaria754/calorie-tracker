import RecordList from "./RecordList";

function ListingSection(props) {
  const { allRecords } = props;
  return <RecordList records={allRecords}></RecordList>;
}
export default ListingSection;
