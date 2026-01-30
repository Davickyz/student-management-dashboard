import { useState } from "react";
import "./App.css";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentCard from "./components/StudentCard";

function App() {

  const [studentsData, setStudentsData] = useState([]);

  const addNewStudent = (newStudent) => {
    setStudentsData([...studentsData, newStudent]);
  };
  return (
    <div>
      <StudentList studentsData={studentsData} />
      <StudentForm studentsData={studentsData} addNewStudent={addNewStudent} />
      <StudentCard />
    </div>
  );
}

export default App;
