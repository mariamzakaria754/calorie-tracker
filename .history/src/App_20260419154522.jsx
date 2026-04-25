import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord date={new Date(2026, 3, 2)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 2)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 3)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 4)}> </CalorieRecord>
    </div>
  );
}

export default App;
