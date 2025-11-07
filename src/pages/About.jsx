export default function About() {
  return (
    <div className="central-content-container">
      <h1>About</h1>
      <p style={{ margin: "1.2rem auto", textAlign: "center", color: "#667" }}>
        This app provides live weather info using Open-Meteo and OpenStreetMap APIs.<br/>
        Built with React, React Router, and Bootstrap for a minimal, modern UI.
      </p>
    </div>
  );
}
