import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord
        date={new Date("2022-03-1")}
        meal="BreakFast"
        content="Eggs"
      ></CalorieRecord>
      <CalorieRecord
        date={new Date("2022-03-2")}
        meal="Lunch"
        content="chicken"
      ></CalorieRecord>
      <CalorieRecord
        date={new Date("2022-03-3")}
        meal="Dinner"
        content="cheese"
      ></CalorieRecord>
      <CalorieRecord
        date={new Date("2022-03-4")}
        meal="Snacks"
        content="chacolate"
      ></CalorieRecord>
    </div>
  );
}

export default App;
