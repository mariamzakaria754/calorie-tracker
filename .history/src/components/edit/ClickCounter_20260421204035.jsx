import "../edit/CaloriesRecordEdit";

function ClickCounter(props) {
  const onClickHandler = () => {
    console.log("Clicked Me");
  };

  return (
    <button type="button" onClick={onClickHandler}>
      ClickedMe
    </button>
  );
}

export default ClickCounter;
