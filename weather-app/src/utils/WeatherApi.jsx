//const API_KEY = 'bf03c86c99f057bed40f986dab7366ad';
const API_KEY = import.meta.env.VITE_API_KEY;
const COUNTRY_CODE = 'in';

console.log(API_KEY);


export const fetchWeatherData = async (zip)=>{
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?zip=${zip},${COUNTRY_CODE}&appid=${API_KEY}&units=metric`);
    if(!response.ok){
        if(response.status === 404){
            throw new Error('Location not found');
        }
        if(response.status === 401){
            throw new Error('Invalid API key');
        }
        throw new Error('Failed to fetch the weather data');
    }

    const data = await response.json();
    console.log("Fetched Data",data);

    return {
        id: data.id,
        name : data.name,
        zip,
        country: COUNTRY_CODE,
        temp : data.main.temp,
        description : data.weather[0].description,
        icon : data.weather[0].icon,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        lastUpdated : Date.now(),
    };
};