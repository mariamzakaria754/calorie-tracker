import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
  const onClickHandler = () => {
    console.log("Clicked Me");
  };

  return (
    <div className="footer"></div>
    <button  type="button" onClick={onClickHandler}>
      ClickedMe
    </button>
  );
}

export default ClickCounter;
