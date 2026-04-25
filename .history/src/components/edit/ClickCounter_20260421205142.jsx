import "./CaloriesRecordEdit.css";

function ClickCounter(props) {
     {setClickCount} = props;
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
