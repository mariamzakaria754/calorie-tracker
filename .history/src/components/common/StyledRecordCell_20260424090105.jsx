import styls from "./StyledRecordCell.module.css";

function StyleRecordCell(props) {
  return <div className="styled-record-cell">{props.children}</div>;
}

export default StyleRecordCell;
