function StudentList(props) {
  const studentsData = props.studentsData;
  return (
    <div className="mb-20">
      <h1 className="font-bold text-4xl mb-8">Student Management Dashboard</h1>
      <p className="text-right pr-1 font-normal mb-4">
        No. of Students:{" "}
        <span className="font-medium">{studentsData.length}</span>
      </p>
      <table className="w-full bg-white text-left text-sm text-gray-500">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 font-medium text-gray-900">
              Student Name
            </th>
            <th className="px-6 py-4 font-medium text-gray-900">Course</th>
            <th className="px-6 py-4 font-medium text-gray-900">Status</th>
          </tr>
        </thead>
        <tbody>
          {studentsData.length < 1 ? (
            <tr>
              <td
                colSpan="3"
                className="px-6 py-10 text-center text-gray-400 italic"
              >
                No Available Students
              </td>
            </tr>
          ) : (
            studentsData.map((student) => (
              <tr key={student.id}>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {student.name}
                </td>
                <td className="px-6 py-4">{student.course}</td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                      student.isActive ? " text-green-600" : "text-red-600"
                    }`}
                  >
                    {student.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
