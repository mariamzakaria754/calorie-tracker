import CalorieRecord from "./components/CalorieRecord";
import RecordList from "./components/RecordList";

function App() {
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <RecordList records={records}></RecordList>
    </div>
  );
}
export default App;
