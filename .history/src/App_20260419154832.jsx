import CalorieRecord from "./components/CalorieRecord";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord date={new Date(2023, 2, 1)}></CalorieRecord>
      <CalorieRecord date={new Date(2023, 2, 2)}></CalorieRecord>
      <CalorieRecord date={new Date(2023, 2, 3)}></CalorieRecord>
      <CalorieRecord date={new Date(2023, 2, 4)}> </CalorieRecord>
    </div>
  );
}

export default App;
