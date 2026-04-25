import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
  const { setClickCount } = props;
  const onClickHandler = () => {
    console.log("Clicked Me");
    setClickCount((previousValue) => previousValue) + 1);
  };

  return (
    <button className="footer" type="button" onClick={onClickHandler}>
      ClickedMe
    </button>
  );
}

export default ClickCounter;
