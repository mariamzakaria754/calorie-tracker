import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
  const onClickHandler = () => {
    console.log("Clicked Me");
  };

  return (
    <div>
      <button className="footer" type="button" onClick={onClickHandler}>
        ClickedMe
      </button>
    </div>
  );
}

export default ClickCounter;
