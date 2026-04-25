import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord
        date={new Data("2022-03-1")}
        meal="BreakFast"
      ></CalorieRecord>
      <CalorieRecord date={new Date("2022-03-2")}></CalorieRecord>
      <CalorieRecord date={new Date("2022-03-3")}></CalorieRecord>
      <CalorieRecord date={new Date("2022-03-4")}> </CalorieRecord>
    </div>
  );
}

export default App;
