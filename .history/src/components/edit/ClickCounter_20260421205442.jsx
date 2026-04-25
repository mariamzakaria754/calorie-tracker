import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
  const { setClickCount, clickCount } = props;
  const onClickHandler = () => {
    console.log("Clicked Me");
    setClickCount(clickCount + 1);
  };

  return (
    <button className="footer" type="button" onClick={onClickHandler}>
      ClickedMe
    </button>
  );
}

export default ClickCounter;
