import { Card } from 'react-bootstrap';
import { ThermometerHalf, Wind, Clock } from 'react-bootstrap-icons';

const weatherCodeIcons = {
  0: '☀️',
  1: '🌤️',
  2: '⛅',
  3: '☁️',
  45: '🌫️',
  48: '🌫️',
  51: '🌦️',
  53: '🌧️',
  55: '🌧️',
  61: '🌧️',
  63: '🌧️',
  65: '🌧️',
  71: '❄️',
  73: '❄️',
  75: '❄️',
  80: '🌧️',
  81: '🌧️',
  82: '🌧️',
  95: '⛈️',
  96: '⛈️',
  99: '⛈️',
};

export default function WeatherCard({ weather, cityName }) {
  if (!weather || !weather.current_weather) return null;
  const cw = weather.current_weather;
  const icon = weatherCodeIcons[cw.weathercode] ?? '❓';

  return (
    <Card className="weather-card shadow-sm mx-auto">
      <Card.Body className="text-center">
        <Card.Title>{cityName}</Card.Title>
        <div style={{ fontSize: '56px', margin: "0.9rem 0" }} aria-label="weather icon">
          {icon}
        </div>
        <h2 style={{ fontWeight: 700 }}>
          {cw.temperature}°C <ThermometerHalf style={{ verticalAlign: "middle" }} />
        </h2>
        <div>
          <span style={{ marginRight: 18 }}>
            <Wind /> Wind: {cw.windspeed} km/h ({cw.winddirection}°)
          </span>
        </div>
        <div>
          <Clock style={{ marginRight: 4, verticalAlign: "-2px" }} />
          As of {new Date(cw.time).toLocaleTimeString()}
        </div>
      </Card.Body>
    </Card>
  );
}
