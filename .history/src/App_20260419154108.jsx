import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord date={new Date(2026, 3, 10)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 20)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 30)}></CalorieRecord>
      <CalorieRecord date={new Date(2026, 3, 31)}> </CalorieRecord>
    </div>
  );
}

export default App;
