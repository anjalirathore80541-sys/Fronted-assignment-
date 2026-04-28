import Sidebar from "../components/Sidebar";

function Result() {
  const subjects = [
    { name: "DSA", marks: 85 },
    { name: "Math", marks: 78 },
    { name: "Interactive", marks: 88 },
    { name: "Cloud Computing", marks: 90 },
    { name: "AI", marks: 82 },
  ];

  const avg =
    subjects.reduce((sum, s) => sum + s.marks, 0) / subjects.length;

  let grade = "A";
  if (avg < 80) grade = "B";
  if (avg < 70) grade = "C";

  return (
    <div style={{display:"flex"}}>
      <Sidebar />

      <div style={{padding:"20px", width:"100%"}}>
        <h2>📄 Result</h2>

        <table className="table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s, i) => (
              <tr key={i}>
                <td>{s.name}</td>
                <td>{s.marks}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="card">
          <h3>Average: {avg.toFixed(1)}</h3>
          <h3>Grade: {grade}</h3>
        </div>
      </div>
    </div>
  );
}

export default Result;