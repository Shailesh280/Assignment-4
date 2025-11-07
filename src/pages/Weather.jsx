import { useState } from 'react';
import CitySelector from '../components/CitySelector';
import WeatherCard from '../components/WeatherCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { useWeather } from '../hooks/useWeather';

export default function Weather() {
  const [cityInfo, setCityInfo] = useState(null);
  const { weather, loading, error, fetchWeather } = useWeather();

  const handleCitySelected = ({ latitude, longitude, name }) => {
    setCityInfo({ latitude, longitude, name });
    fetchWeather(latitude, longitude);
  };

  return (
    <div className="central-content-container">
      <h2 style={{textAlign: "center", fontWeight: "bold", color: "#3588e9" }}>Check Weather by City</h2>
      <CitySelector onCitySelected={handleCitySelected} />
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {weather && cityInfo && <WeatherCard weather={weather} cityName={cityInfo.name} />}
    </div>
  );
}
