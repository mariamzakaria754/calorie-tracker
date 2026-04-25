import { useState } from "react";
import ListingSection from "./components/calorieRecordSection/ListingSection";
import CaloriesRecordEdit from "./components/edit/CaloriesRecordEdit";
import Modal from "react-modal";
import styles from "./App.module.css";
import RecordList from "./components/calorieRecordSection/RecordList";

const INITIAL_RECORDS = [
  {
    id: 1,
    date: new Date("2022-03-1"),
    meal: "BreakFast",
    content: "Eggs",
    calories: -340,
  },
  {
    id: 2,
    date: new Date("2022-03-2"),
    meal: "Lunch",
    content: "chicken",
    calories: 600,
  },
  {
    id: 3,
    date: new Date("2022-03-3"),
    meal: "Dinner",
    content: "cheese",
    calories: 200,
  },
  {
    id: 4,
    date: new Date("2022-03-4"),
    meal: "Snacks",
    content: "chacolate",
    calories: 500,
  },
];
function App() {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [nextId, setNextId] = useState(5);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const formSubmitHandler = (record) => {
    const formattedRecord = {
      ...record,
      date: new Date(record.date),
      id: nextId,
    };

    setNextId((lastVal) => lastVal + 1);
    setRecords((prevRecords) => [formattedRecord, ...prevRecords]);

    handleCloseModal();
  };
  const deleteRecordHandler = (id) => {
    setRecords((prevRecords) =>
      prevRecords.filter((record) => record.id !== id),
    );
  };

  const modalStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%,-50%)",
      padding: "0",
      border: "none",
      borderRadius: "var( --theme-border-radius-smooth)",
    },
    overlay: {
      backgroundColor: "rgba(0,0,0,0.5)",
    },
  };
  return (
    <div className="App">
      <h1 className={styles.title}>Calorie Tracker</h1>
      <Modal
        isOpen={isModalOpen}
        contentLabel="modal"
        onRequestClose={handleCloseModal}
        style={modalStyles}
      >
        <CaloriesRecordEdit
          onFormSubmit={formSubmitHandler}
          onCancel={handleCloseModal}
        />
      </Modal>
      <ListingSection allRecords={records} onDelete={deleteRecordHandler} />
      <RecordList
        records={allRecords.filter(dateFilter)}
        onDelete={deleteRecordHandler}
      />

      <button className={styles["open-modal-btn"]} onClick={handleOpenModal}>
        Track food
      </button>
    </div>
  );
}
export default App;
