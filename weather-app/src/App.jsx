import './styles.css';
import { useState } from 'react';
import Header from './components/Header';
import WeatherCard from './components/WeatherCard';
import AddLocation from './components/AddLocation';
import {fetchWeatherData} from './utils/WeatherApi';

const App = () => {

  const [weatherData, setWeatherData] = useState([]);
  const [isModalOpen,setIsModalOpen] = useState(false);

  const handleAddLocation = async (zipCode) =>{
    const exists = weatherData.some((w) => w.zip === zipCode);
    if(exists){
      throw new Error('Location already added');
    }

    const weather = await fetchWeatherData(zipCode);
    setWeatherData([...weatherData,weather]);
  };

  const handleRefreshWeather = async (index) => {
    const location = weatherData[index];
    const updated = await fetchWeatherData(location.zip);
    const newData = [...weatherData];
    newData[index] = updated;
    setWeatherData(newData);
  };

  const handleRemoveLocation = (index) => {
    setWeatherData(weatherData.filter((_,i) => i !==index));
  };

  return (
    <div className='app'>
      <Header/>

      <main className='main-container'>
        {weatherData.length === 0?(
          <div className='empty-state'>
            <button onClick={()=>setIsModalOpen(true)} className='add-location-btn'>
              Add a Location
            </button>
          </div>

        ):(
          <div className='weather-grid'>
            {weatherData.map((weather,index)=>(
              <WeatherCard key={`${weather.zip}-${weather.id}`}
              weather = {weather}
              onRefresh={()=>handleRefreshWeather(index)}
              onRemove={()=>handleRemoveLocation(index)}
              />
            ))}
          </div>
        )}
      </main>
      {weatherData.length > 0 && weatherData.length <=10 && (
        <button onClick={()=>setIsModalOpen(true)}
        className='floating-add-btn' aria-label="Add Location">
          + Add a Location
        </button>
      )}
      <AddLocation isOpen={isModalOpen}
      onClose={()=>setIsModalOpen(false)}
      onSubmit={handleAddLocation} />
    </div>
  );
}
export default App;
