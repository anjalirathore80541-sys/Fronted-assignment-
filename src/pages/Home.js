import Sidebar from "../components/Sidebar";

function Home() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
          background: "#f4f6f9",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Welcome Box */}
        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center",
            width: "60%",
          }}
        >
          <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
            Welcome, Anjali 👩‍🎓
          </h1>

          <p style={{ fontSize: "18px", color: "gray" }}>
            Track your academic progress and stay updated with your performance 📊
          </p>
        </div>

        {/* Quick Info Cards */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div style={cardStyle}>
            <h3>📊 Attendance</h3>
            <p>88%</p>
          </div>

          <div style={cardStyle}>
            <h3>📄 Result</h3>
            <p>A Grade</p>
          </div>

          <div style={cardStyle}>
            <h3>🔔 Alerts</h3>
            <p>3 New</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  textAlign: "center",
  width: "150px",
};

export default Home;
