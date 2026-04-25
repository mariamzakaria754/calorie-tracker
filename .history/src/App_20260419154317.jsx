import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord date={new Date(2026, 3, 1)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 2)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 3)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 34)}> </CalorieRecord>
    </div>
  );
}

export default App;
