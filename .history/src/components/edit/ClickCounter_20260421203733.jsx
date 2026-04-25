function ClickCounter(props) {
  const onClickHandler = () => {
    console.log("Clicked Me");
  };

  return;
  <button type="button" onClick={onClickHandler}></button>;
}

export default ClickCounter;
