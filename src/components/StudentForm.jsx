import { useState } from "react";

function StudentForm(props) {
  const studentsData = props.studentsData;
  const [student, setStudent] = useState({
    name: "",
    course: "",
    isActive: true,
  });
  function getStudentData() {
    if (student.name !== "" && student.course !== "") {
      const studentWithId = {
        ...student,
        id: studentsData.length + 1,
      };

      props.addNewStudent(studentWithId);

      setStudent({
        name: "",
        course: "",
        isActive: true,
      });
    } else {
      alert("Name & Course not Defined");
    }
  }
  return (
    <div className="flex items-cemter justify-center">
      <form action="" className="space-y-5 flex flex-col w-75 h-75 p-10">
        <input
          className="border border-gray-200 rounded px-4 py-2 font-medium"
          id="studentName"
          type="text"
          placeholder="Student name"
          value={student.name}
          onChange={(e) => {
            setStudent({
              ...student,
              name: e.target.value,
            });
          }}
        />
        <input
          className="border border-gray-200 rounded px-4 py-2 font-medium"
          id="studentCourse"
          type="text"
          placeholder="Course"
          value={student.course}
          onChange={(e) => {
            setStudent({
              ...student,
              course: e.target.value,
            });
          }}
        />
        <select
          className="border border-gray-200 rounded px-4 py-2 font-medium w-full"
          name=""
          id=""
          value={student.isActive ? "active" : "inactive"}
          onChange={(e) => {
            const booleanValue = e.target.value === "active";
            setStudent({
              ...student,
              isActive: booleanValue,
            });
          }}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button
          className="bg-[#111] text-white text-sm rounded-md cursor-pointer px-4 py-2 font-medium transition-all duration-300 hover:scale-105 w-full"
          onClick={getStudentData}
          type="button"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
