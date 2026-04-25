function CalorieRecordDate(){
 const month = props.date.toLocaleString({ month: "long" });
 const day = props.date.getDate();
 const year = props.date.getFullYear();

 return(

         <div>{month}</div>
        <div>{day}</div>
        <div>{year}</div>
 );
}
export default CalorieRecordDate;
