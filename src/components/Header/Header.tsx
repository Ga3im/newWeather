import { useRef, type Dispatch, type SetStateAction } from "react";
import styles from "./Header.module.css";
import {
  getForecat,
  getForecatfromCoord,
  getWeather,
  getWeatherfromCoord,
} from "../../services/api";
import type { dataType, forecastType } from "../WeatherPage/WeatherPage";

type propHeader = {
  setCityName: Dispatch<SetStateAction<string>>;
  cityName: string;
  data: dataType | null;
  isLoading: boolean;
  setData: Dispatch<SetStateAction<dataType | null>>;
  setForecast: Dispatch<SetStateAction<forecastType[]>>;
  setErr: Dispatch<SetStateAction<string>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setWeatherDaysLoading: Dispatch<SetStateAction<boolean>>;
};

const Header = ({
  setCityName,
  cityName,
  data,
  setData,
  setForecast,
  setErr,
  isLoading,
  setIsLoading,

  setWeatherDaysLoading,
}: propHeader) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setWeatherDaysLoading(true);
    setIsLoading(true);

    try {
      const res = await getWeather(cityName);
      setData(res);
      setIsLoading(false);

      if (inputRef.current !== null) {
        inputRef.current.value = "";
      }
    } catch (error: unknown) {
      const err = error as Error;
      setIsLoading(false);
      setErr(err.message);
    }

    try {
      const res = await getForecat(cityName);
      setWeatherDaysLoading(false);
      setForecast(
        res.list.filter((i: forecastType) => {
          let hour = new Date(i.dt_txt).getHours();
          if (new Date(i.dt_txt) > new Date()) {
            if (hour === 3 || hour === 9 || hour === 15 || hour === 21) {
              return i;
            }
          }
        })
      );
    } catch (error: unknown) {
      const err = error as Error;
      setWeatherDaysLoading(false);
      setWeatherDaysLoading(false);
      setErr(err.message);
    }
  };

  const currentLocationBtn = () => {
    setIsLoading(true);
    setWeatherDaysLoading(true);
    if (isLoading) return;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        };
        setErr("");
        try {
          const [weatherRes, forecastRes] = await Promise.all([
            getWeatherfromCoord(coords),
            getForecatfromCoord(coords),
          ]);

          setData(weatherRes);
          setIsLoading(false);
          const now = Date.now();
          const filteredForecast = forecastRes.list.filter((i: any) => {
            const forecastTime = new Date(i.dt_txt).getTime();
            const hour = new Date(i.dt_txt).getHours();
            return forecastTime > now && [3, 9, 15, 21].includes(hour);
          });

          setForecast(filteredForecast);
          setWeatherDaysLoading(false);
        } catch (error: any) {
          setErr(error.message || "Ошибка при загрузке данных");
        } finally {
          setIsLoading(false);
          setWeatherDaysLoading(false);
        }
      },
      (error) => {
        setErr(`Геолокация недоступна или отклонена, ${error.message}`);
        setIsLoading(false);
      }
    );
  };

  return (
    <header className={styles.header}>
      <div className={styles.logoArea} onClick={() => window.location.reload()}>
        <div className={styles.logoIcon}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        </div>
      </div>

      <form className={styles.searchContainer} onSubmit={handleSearch}>
        <svg
          className={styles.searchIcon}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          className={styles.searchInput}
          defaultValue={data ? data.name : ""}
          onChange={(e) => setCityName(e.target.value)}
          placeholder="Поиск города..."
          onFocus={(e) => e.target.select()}
        />
      </form>

      <div onClick={currentLocationBtn} className={styles.container}>
        <button className={styles.iconButton}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
