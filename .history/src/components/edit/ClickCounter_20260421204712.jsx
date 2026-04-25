import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
  const onClickHandler = () => {
    console.log("Clicked Me");
  };

  return (
    <div className="footer">
      <button type="button" onClick={onClickHandler}>
        ClickedMe
      </button>
    </div>
  );
}

export default ClickCounter;
