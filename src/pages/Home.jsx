import { CloudSun } from 'react-bootstrap-icons';

export default function Home() {
  return (
    <div className="central-content-container">
      <div style={{textAlign: 'center', margin: '2rem 0'}}>
        <CloudSun size={56} color="#3b82f6" style={{marginBottom: "0.7rem"}} />
        <h1 style={{ marginBottom: '1.4rem' }}>WeatherApp</h1>
        <p style={{ fontSize: '1.13rem', color: '#444', margin: '5.5px auto 0' }}>
          Get accurate, real-time weather for any city worldwide.<br/>
          <span style={{fontSize:".94rem",color:"#7b96c8"}}>Find forecasts using a beautiful, minimal UI.</span>
        </p>
      </div>
    </div>
  );
}
