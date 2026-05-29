import { useState } from "react";
import "./App.css";
import ActivityItem from "./ActivityItem";

function App() {
  const [activities, setActivities] = useState([
    "Belajar React",
    "Mengerjakan Tugas",
  ]);

  const [input, setInput] = useState("");

  const addActivity = () => {
    if (input !== "") {
      setActivities([...activities, input]);
      setInput("");
    }
  };

  const deleteActivity = (index) => {
    const dataBaru = activities.filter((_, i) => i !== index);
    setActivities(dataBaru);
  };

  return (
    <div className="container">
      <h1>Daftar Aktivitas Mahasiswa</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Masukkan aktivitas"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addActivity}>
          Tambah
        </button>
      </div>

      {activities.length === 0 ? (
        <p>Belum ada aktivitas</p>
      ) : (
        <ul>
          {activities.map((activity, index) => (
            <ActivityItem
              key={index}
              activity={activity}
              onDelete={() => deleteActivity(index)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;