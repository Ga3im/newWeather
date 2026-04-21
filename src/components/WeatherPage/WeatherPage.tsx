import { useEffect, useRef, useState } from "react";
import styles from "./WeatherPage.module.css";
import Header from "../Header/Header";
import CurrentDay from "../CurrentDay/CurrentDay";
import { ForecastList } from "../Forecat/Forecat";
import { getForecatfromCoord, getWeatherfromCoord } from "../../services/api";
import { MyMap } from "../Map/Map";

export type dataType = {
  name: string;
  id: number;
  cod: number;
  timezone: number;
  base: string;
  dt: number;
  visibility: number;

  coord: {
    lon: number;
    lat: number;
  };

  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level?: number;
    grnd_level?: number;
  };

  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;

  clouds: {
    all: number;
  };

  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };

  snow?: {
    "1h": number;
    "3h": number;
  };
  rain?: {
    "1h": number;
    "3h": number;
  };

  sys: {
    type?: number;
    id?: number;
    country?: string;
    sunrise: number;
    sunset: number;
  };
};

export type forecastType = {
  dt: number;
  dt_txt: string;
  visibility: number;
  pop: number;

  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    sea_level?: number;
    grnd_level?: number;
    humidity: number;
    temp_kf?: number;
  };

  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;

  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  snow?: {
    "1h": number;
    "3h": number;
  };
  rain?: {
    "1h": number;
    "3h": number;
  };
};

const WeatherDashboard = () => {
  const [data, setData] = useState<dataType | null>(null);
  const [cityName, setCityName] = useState("");
  const [forecast, setForecast] = useState<forecastType[]>([]);
  const [err, setErr] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [weatherDaysLoading, setWeatherDaysLoading] = useState<boolean>(false);

  useEffect(() => {
    if (err) {
      const timer = setTimeout(() => setErr(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [err]);

  const hasFetched = useRef(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        if (hasFetched.current) return;
        hasFetched.current = true;

        const coords: { lat: number; lon: number } = {
          lat: Number(pos.coords.latitude),
          lon: Number(pos.coords.longitude),
        };
        setIsLoading(true);
        setWeatherDaysLoading(true);
        try {
          const [weatherRes, forecastRes] = await Promise.all([
            getWeatherfromCoord(coords),
            getForecatfromCoord(coords),
          ]);
          setData(weatherRes);
          const filteredForecast = forecastRes.list.filter(
            (i: forecastType) => {
              const forecastDate = new Date(String(i.dt_txt));
              const hour = forecastDate.getHours();
              return forecastDate > new Date() && [3, 9, 15, 21].includes(hour);
            }
          );
          setForecast(filteredForecast);
        } catch (error: any) {
          setErr(error.message);
        } finally {
          setIsLoading(false);
          setWeatherDaysLoading(false);
        }
      },
      (error) => {
        setErr(`Геолокация недоступна: ${error.message}`);
      }
    );
  }, []);

  return (
    <div className={styles.wrapper}>
      <Header
        isLoading={isLoading}
        cityName={cityName}
        setCityName={setCityName}
        setIsLoading={setIsLoading}
        data={data}
        setData={setData}
        setForecast={setForecast}
        setErr={setErr}
        setWeatherDaysLoading={setWeatherDaysLoading}
      />
      <MyMap
        setWeatherDaysLoading={setWeatherDaysLoading}
        setData={setData}
        setForecast={setForecast}
        setErr={setErr}
        setIsLoading={setIsLoading}
        lat={data ? data.coord.lat : 0}
        lon={data ? data.coord.lon : 0}
      />
      <div className={styles.content}>
        <CurrentDay data={data} isLoading={isLoading} />
        <ForecastList
          forecast={forecast}
          weatherDaysLoading={weatherDaysLoading}
        />
      </div>
    </div>
  );
};

export default WeatherDashboard;
