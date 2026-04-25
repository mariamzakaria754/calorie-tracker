import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord
        date={new Date("2022-03-1")}
        meal="BreakFast"
        content="Eggs"
        calories="340"
      ></CalorieRecord>
      <CalorieRecord
        date={new Date("2022-03-2")}
        meal="Lunch"
        content="chicken"
        calories="600"
      ></CalorieRecord>
      <CalorieRecord
        date={new Date("2022-03-3")}
        meal="Dinner"
        content="cheese"
        calories="600"
      ></CalorieRecord>
      <CalorieRecord
        date={new Date("2022-03-4")}
        meal="Snacks"
        content="chacolate"
        calories="600"
      ></CalorieRecord>
    </div>
  );
}

export default App;
