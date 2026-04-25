import styls from "./StyledRecordCell.module.css";

function StyleRecordCell(props) {
  return <div className={styles["styledrecord-cell"]}>{props.children}</div>;
}

export default StyleRecordCell;
