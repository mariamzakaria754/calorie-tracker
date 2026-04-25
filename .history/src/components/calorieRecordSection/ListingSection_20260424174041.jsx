import RecordList from "./RecordList";

function ListingSection(props) {
  const { allRecord } = props;
  return <RecordList records={records}></RecordList>;
}
export default ListingSection;
