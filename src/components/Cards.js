function Cards() {
  return (
    <div style={{display:"flex", gap:"20px", marginTop:"20px"}}>

      <div style={{background:"#3498db", color:"white", padding:"20px", borderRadius:"10px"}}>
        <h3>Subjects</h3>
        <p>5</p>
      </div>

      <div style={{background:"#2ecc71", color:"white", padding:"20px", borderRadius:"10px"}}>
        <h3>Assignments</h3>
        <p>3</p>
      </div>

      <div style={{background:"#e67e22", color:"white", padding:"20px", borderRadius:"10px"}}>
        <h3>Progress</h3>
        <p>80%</p>
      </div>

    </div>
  );
}

export default Cards;