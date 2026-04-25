import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord
        date={new Date("2022-03-1")}
        meal="BreakFast"
      ></CalorieRecord>
      <CalorieRecord date={new Date("2022-03-2")} meal="Lunch"></CalorieRecord>
      <CalorieRecord date={new Date("2022-03-3")} meal="Dinner"></CalorieRecord>
      <CalorieRecord date={new Date("2022-03-4")} meal="Snacks">
        {" "}
      </CalorieRecord>
    </div>
  );
}

export default App;
