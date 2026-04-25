import CalorieRecord from "./components/CalorieRecord";

function App() {
  const records=[
    {  date:new Date("2022-03-1"),
        meal:"BreakFast",
        content:"Eggs",
        calories:"340",
      }
        ,{
             date:new Date("2022-03-2"),
        meal:"Lunch",
        content:"chicken",
        calories:"600",

        },{
             date:new Date("2022-03-3"),
        meal:"Dinner",
        content:"cheese",
        calories:"200",

        },{
              date:{new Date("2022-03-4")}
        meal:"Snacks"
        content:"chacolate"
        calories:"500"
        }

      ];
  return (
    <div className="App">
      <h1>Welcom to React with Almdrasa!</h1>
      <CalorieRecord

      />
      <CalorieRecord

      />
      <CalorieRecord

      />
      <CalorieRecord

      />
    </div>
  );
}
export default App;
