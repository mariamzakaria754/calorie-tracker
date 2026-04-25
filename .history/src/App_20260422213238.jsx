import { useState } from "react";
import RecordList from "./components/calorieRecordSection/RecordList";
import CaloriesRecordEdit from "./components/edit/CaloriesRecordEdit";

const INITIAL_RECORDS = [
  {
    id: 1,
    date: new Date("2022-03-1"),
    meal: "BreakFast",
    content: "Eggs",
    calories: "340",
  },
  {
    id: 2,
    date: new Date("2022-03-2"),
    meal: "Lunch",
    content: "chicken",
    calories: "600",
  },
  {
    id: 3,
    date: new Date("2022-03-3"),
    meal: "Dinner",
    content: "cheese",
    calories: "200",
  },
  {
    id: 4,
    date: new Date("2022-03-4"),
    meal: "Snacks",
    content: "chacolate",
    calories: "500",
  },
];
function App() {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [nextId, setNextId] = useState(5);

  const formSubmitHandler = (record) => {
    const formattedRecord = {
      ...record,
      date: new Date(record.date),
      id: nextId,
    };

    const deleteRecordHandler = (id) => {
      setRecords((prevRecords) =>
        prevRecords.fillter((record) => record.id !== id),
      );
    };
    setNextId((lastVal) => lastVal + 1);
    setRecords((prevRecords) => [formattedRecord, ...prevRecords]);
  };
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CaloriesRecordEdit onFormSubmit={formSubmitHandler} />
      <RecordList records={records} onDelete={deleteRecordHandler} />
    </div>
  );
}
export default App;
