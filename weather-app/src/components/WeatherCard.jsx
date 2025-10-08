import {useState} from 'react';

const WeatherCard = ({weather, onRefresh, onRemove}) => {

    const [isRefreshing,setIsRefreshing] = useState(false);

    const handleRefresh = async() =>{
        setIsRefreshing(true);
        try{
            await onRefresh();
        }
        finally {
            setIsRefreshing(false);
        }
    };

    const formatTime = (timestamp) =>{
        return new Date(timestamp).toLocaleTimeString('en-IN',{
            hour : '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className='weather-card'>
            <div className='weather-card-header'>
                <div>
                    <h3 className='weather-card-title'>{weather.name}</h3>
                    <p className='weather-card-pin'>
                        PIN : {weather.zip}
                    </p>
                </div>
                 <button onClick= {handleRefresh} className='refresh-btn' aria-label="Refresh weather data">
                        {isRefreshing? '⟳' : '↻'}
                </button>
                <button onClick={onRemove} className='remove-btn' aria-label="Remove location">
                   ✕
                </button>

            </div>
            <div className='weather-card-content'>
                <div className='weather-temp-section'>
                    <div>
                        <p className='weather-temp'>
                            {Math.round(weather.temp)}°C
                        </p>
                        <p className='weather-description'>
                            {weather.description}
                        </p>
                    </div>
                   
                </div>
            </div>
            <div className='weather-last-updated'>
                Last Updated: {formatTime(weather.lastUpdated)}
            </div>
        </div>
    );

};

export default WeatherCard;
