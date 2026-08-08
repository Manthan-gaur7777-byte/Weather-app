import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [city, setCity] = useState("Trichy");
  const [inputCity, setInputCity] = useState("Trichy");
  const [Temp, setTemp] = useState("32");
    const [Humidity, setHum] = useState("56");
    const [wind_speed, setwind] = useState("23");
   const [state, setstate] = useState("Tamil nadu");
const [error, setError] = useState("");

useEffect(() => {
    if (results.length === 0) return;

    const selected = results[count];

    if (!selected) return;

    setCity(selected.name);
    setstate(selected.admin1);

    async function getWeather() {
        setLoading(true);

        try {
            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${selected.latitude}&longitude=${selected.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
            );

            const data = await response.json();

            setTemp(data.current.temperature_2m);
            setHum(data.current.relative_humidity_2m);
            setwind(data.current.wind_speed_10m);

        } catch (error) {
            setError("❌ Could not fetch weather.");
        } finally {
            setLoading(false);
        }
    }

    getWeather();

}, [count, results]);
return (
  <div className="container">
      <h1>🌤 Weather App</h1>

      <div className="search-box">
      <input
          value={inputCity}
          onChange={(e) => {setInputCity(e.target.value); setLoading(true)}}
      />

<button onClick={async () => {
    setLoading(true);
    setError("");

    try {
        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${inputCity}`
        );

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error("City not found");
        }

        setResults(data.results);
        setCount(0);

    } catch (error) {
        setError("❌ Could not find this city.");
    } finally {
        setLoading(false);
    }
}}>
    Search
</button>
        
      </div>
      <button onClick={() =>setCount(count + 1)}>
          Change City
      </button>
      <div className="weather-card">
        {loading? (
                <h2> We are loading </h2>
              ):(
                <>
        <h2>{city}</h2>

        <p>🌡 Temperature: {Temp}°C</p>

        <p>💧 Humidity: {Humidity}%</p>

        <p>City in {state}</p>

        <p>💨 Wind Speed: {wind_speed} km/h</p></>)
        }
        </div>
    </div>)
} 

export default App
