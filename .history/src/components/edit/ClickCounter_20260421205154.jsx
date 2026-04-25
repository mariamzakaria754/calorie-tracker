import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
  const { setClickCount } = props;
  const onClickHandler = () => {
    console.log("Clicked Me");
  };

  return (
    <button className="footer" type="button" onClick={onClickHandler}>
      ClickedMe
    </button>
  );
}

export default ClickCounter;
