import { useState } from 'react';
import { FormControl, Button } from 'react-bootstrap';

function CitySelector({ onCitySelected }) {
  const [city, setCity] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!city.trim()) return;

    setSearching(true);
    setSearchError(null);

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json&limit=1`
      );
      const results = await res.json();
      if (results.length === 0) throw new Error('City not found');
      const { lat, lon, display_name } = results[0];
      onCitySelected({ latitude: parseFloat(lat), longitude: parseFloat(lon), name: display_name });
    } catch (err) {
      setSearchError(err.message);
    } finally {
      setSearching(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '94%', margin: "0 auto" }}>
      <FormControl
        type="search"
        placeholder="Enter city name"
        value={city}
        onChange={e => setCity(e.target.value)}
        disabled={searching}
        aria-label="City name"
        style={{ fontSize: "1.1rem", marginBottom: '1.1rem', padding: "0.72rem 1.1rem" }}
        required
      />
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          type="submit"
          variant="primary"
          disabled={searching}
          style={{
            width: '60%',
            fontSize: '1.15rem',
            borderRadius: '30px',
            fontWeight: '600',
            padding: '0.67rem 0',
            boxShadow: "0 2px 8px rgba(51,146,249,0.07)"
          }}
        >
          {searching ? 'Searching...' : 'Search'}
        </Button>
      </div>
      {searchError && <p className="text-danger" style={{ textAlign: 'center', marginTop: 10 }}>{searchError}</p>}
    </form>
  );
}

export default CitySelector;
