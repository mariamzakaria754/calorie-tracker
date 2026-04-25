import styls from "./StyledRecordCell.module.css";

function StyleRecordCell(props) {
  return (
    <div className={styles["styled - record - cell"]}>{props.children}</div>
  );
}

export default StyleRecordCell;
