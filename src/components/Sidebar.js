// import { Link } from "react-router-dom";

// function Sidebar() {
//   return (
//     <div style={{
//       width:"220px",
//       height:"100vh",
//       background:"#1e272e",
//       color:"white",
//       padding:"20px"
//     }}>
//       <h2>🎓 Dashboard</h2>

//       <ul style={{listStyle:"none", padding:0}}>
//         <li><Link to="/" style={{color:"white"}}>🏠 Home</Link></li>
//         <li><Link to="/attendance" style={{color:"white"}}>📊 Attendance</Link></li>
//         <li><Link to="/result" style={{color:"white"}}>📄 Result</Link></li>
//         <li><Link to="/notification" style={{color:"white"}}>🔔 Notification</Link></li>
//       </ul>
//     </div>
//   );
// }

// export default Sidebar;


import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const linkStyle = (path) => ({
    display: "block",
    padding: "12px 15px",
    margin: "10px 0",
    borderRadius: "8px",
    textDecoration: "none",
    color: "white",
    background: location.pathname === path ? "#3498db" : "transparent",
    transition: "0.3s",
  });

  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#1e272e",
      color: "white",
      padding: "20px"
    }}>
      <h2 style={{ marginBottom: "30px" }}>🎓 Dashboard</h2>

      <Link to="/" style={linkStyle("/")}>🏠 Home</Link>
      <Link to="/attendance" style={linkStyle("/attendance")}>📊 Attendance</Link>
      <Link to="/result" style={linkStyle("/result")}>📄 Result</Link>
      <Link to="/notification" style={linkStyle("/notification")}>🔔 Notification</Link>
    </div>
  );
}

export default Sidebar;