import Sidebar from "../components/Sidebar";

function Attendance() {
  const subjects = [
    { name: "DSA", attendance: 90 },
    { name: "Math", attendance: 85 },
    { name: "Interactive", attendance: 88 },
    { name: "Cloud Computing", attendance: 92 },
    { name: "AI", attendance: 87 },
  ];

  const total =
    subjects.reduce((sum, s) => sum + s.attendance, 0) / subjects.length;

  return (
    <div style={{display:"flex"}}>
      <Sidebar />

      <div style={{padding:"20px", width:"100%"}}>
        <h2>📊 Attendance</h2>

        <table className="table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s, i) => (
              <tr key={i}>
                <td>{s.name}</td>
                <td>{s.attendance}%</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="card">
          <h3>Overall Attendance: {total.toFixed(1)}%</h3>
        </div>
      </div>
    </div>
  );
}

export default Attendance;