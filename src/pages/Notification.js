import Sidebar from "../components/Sidebar";

function Notification() {
  const notes = [
    "Assignment due tomorrow",
    "Math test on Friday",
    "Project review next week",
    "Cloud viva scheduled",
  ];

  return (
    <div style={{display:"flex"}}>
      <Sidebar />

      <div style={{padding:"20px"}}>
        <h2>🔔 Notifications</h2>

        {notes.map((n, i) => (
          <div key={i} className="card">
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notification;