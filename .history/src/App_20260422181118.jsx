// import CalorieRecord from "./components/CalorieRecord";
import RecordList from "./components/calorieRecordSection/RecordList";
import CaloriesRecordEdit from "./components/edit/CaloriesRecordEdit";

const INITIAL_RECORDS = function App() {
  const records = [
    {
      date: new Date("2022-03-1"),
      meal: "BreakFast",
      content: "Eggs",
      calories: "340",
    },
    {
      date: new Date("2022-03-2"),
      meal: "Lunch",
      content: "chicken",
      calories: "600",
    },
    {
      date: new Date("2022-03-3"),
      meal: "Dinner",
      content: "cheese",
      calories: "200",
    },
    {
      date: new Date("2022-03-4"),
      meal: "Snacks",
      content: "chacolate",
      calories: "500",
    },
  ];

  const formSubmitHandler = (Record) => {
    console.log(Record);
  };
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CaloriesRecordEdit onFormSubmit={formSubmitHandler} />
      <RecordList records={records} />
    </div>
  );
};
export default App;
