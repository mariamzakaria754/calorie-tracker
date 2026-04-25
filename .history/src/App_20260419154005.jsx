import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord date="new Date(2026, 3, 19)"></CalorieRecord>
      <CalorieRecord></CalorieRecord>
      <CalorieRecord></CalorieRecord>
      <CalorieRecord></CalorieRecord>
    </div>
  );
}

export default App;
