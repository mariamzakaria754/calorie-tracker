function CalorieRecordDate(props) {
  const month = props.date.toLocaleString({ month: "long" });
  const day = props.date.getDate();
  const year = props.date.getFullYear();

  return (
    <div className="record-date">
      <div className="">{month}</div>
      <div>{day}</div>
      <div>{year}</div>
    </div>
  );
}
export default CalorieRecordDate;
//   const dateRecord = props.date.toLocaleString();
//   const formattedDate = props.date.toLocaleDateString("default", {
//     month: "long",
//     day: "numeric",
//     year: "numeric",
//   });
