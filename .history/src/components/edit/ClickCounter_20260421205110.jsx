import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
  const onClickHandler = () => {
    {setClikCounter} = props;
    console.log("Clicked Me");
  };

  return (
    <button className="footer" type="button" onClick={onClickHandler}>
      ClickedMe
    </button>
  );
}

export default ClickCounter;
