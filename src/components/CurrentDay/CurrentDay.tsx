import { DaylightHours } from "../DaylightHours/DaylightHours";
import { CloudsIcon } from "../Icons/Clouds";
import { FogIcon } from "../Icons/Fog";
import { RainIcon } from "../Icons/Rain";
import { SnowIcon } from "../Icons/Snow";
import { ThunderstormIcon } from "../Icons/Storm";
import { SunIcon } from "../Icons/Sun";
import type { dataType } from "../WeatherPage/WeatherPage";
import styles from "./CurrentDay.module.css";

type CurrentDayProp = {
  data: dataType | null;
  isLoading: boolean;
};

type weatherType = {
  city: string;
  date: string;
  temp: string;
  feelsLike: string;
  condition: string;
  humidity: number;
  windSpeed: number;
  windDeg: number;
  pressure: number;
  sys: {
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  snow?: number;
  rain?: number;
};

const CurrentDay = ({ data, isLoading }: CurrentDayProp) => {
  const cityTimeMs = data ? (data.dt + data.timezone) * 1000 : 0;
  const cityDate = new Date(cityTimeMs);

  const week = new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    timeZone: "UTC",
  }).format(cityDate);

  const monthLong = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(cityDate);

  const weather: weatherType | null = data
    ? {
        city: data.name,
        date: `${week}, ${monthLong}`,
        temp: (data.main.temp - 273.15).toFixed(0),
        feelsLike: (data.main.feels_like - 273.15).toFixed(0),
        condition: data.weather[0].main,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        windDeg: data.wind.deg,
        pressure: Math.round(data.main.pressure * 0.75006),
        sys: {
          sunrise: data.sys.sunrise,
          sunset: data.sys.sunset,
        },
        timezone: data.timezone,
        snow: data.snow?.["1h"],
        rain: data.rain?.["1h"],
      }
    : null;

  const getWeatherIcon = (weatherDes: string) => {
    weatherDes = weatherDes.toLocaleLowerCase();
    switch (weatherDes) {
      case "snow":
        return (
          <SnowIcon
            isStatic={false}
            description={weather ? weather.condition : ""}
          />
        );
      case "fog":
        return <FogIcon isStatic={false} />;
      case "clouds":
        return (
          <CloudsIcon
            isStatic={false}
            description={weather ? weather.condition : ""}
          />
        );
      case "thunderstorm":
        return <ThunderstormIcon isStatic={false} />;
      case "rain":
        return (
          <RainIcon
            isStatic={false}
            description={weather ? weather.condition : ""}
          />
        );
      case "clear":
        return <SunIcon isStatic={false} />;
      default:
        return <SunIcon isStatic={false} />;
    }
  };

  return (
    <section className={styles.card}>
      {!isLoading && weather ? (
        <>
          <div className={styles.condition}>{weather.condition}</div>
          <div className={styles.topRow}>
            <div className={styles.location}>
              <h2>{weather.city}</h2>
              <span className={styles.date}>{weather.date}</span>
            </div>
          </div>
          <div className={styles.main}>
            <div className={styles.mainWeather}>
              <div className={styles.tempWrapper}>
                <div className={styles.bigTemp}>
                  {Number(weather.temp) > 0
                    ? `+${weather.temp}`
                    : weather.temp === "-0"
                    ? "0"
                    : weather.temp}
                  °
                </div>
                <span className={styles.date}>
                  Ощущается как {weather.feelsLike}°
                </span>
              </div>

              <div className={styles.iconContainer}>
                {getWeatherIcon(weather.condition)}
              </div>
            </div>
            <DaylightHours
              sunrise={weather.sys.sunrise}
              sunset={weather.sys.sunset}
              timezone={weather.timezone}
            />
          </div>
          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Ветер</span>
              <span className={styles.detailValue}>
                <svg
                  className={styles.windIcon}
                  style={{ transform: `rotate(${weather.windDeg}deg)` }}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
                </svg>
                {weather.windSpeed} м/с
              </span>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Влажность</span>
              <span className={styles.detailValue}>💧 {weather.humidity}%</span>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Давление</span>
              <span className={styles.detailValue}>
                ⏲ {weather.pressure} мм
              </span>
            </div>

            {weather.snow || weather.rain ? (
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Осадки</span>
                <span className={styles.detailValue}>
                  {weather.snow ? `❄️ ${weather.snow}мм` : ""}
                  {weather.rain ? `💧 ${weather.rain}мм` : ""}
                </span>
              </div>
            ) : null}
          </div>
        </>
      ) : (
        <>
          <div className={styles.topRow}>
            <div className={styles.locationLoad}>
              <h2></h2>
              <span className={styles.dateLoad}></span>
            </div>
            <div className={styles.conditionLoad}></div>
          </div>
          <div className={styles.mainWeather}>
            <div className={styles.tempWrapper}>
              <div className={styles.bigTempLoad}>
                <p></p>°
              </div>
              <p className={styles.detailValueLoad}>
                Ощущается как <p></p>°
              </p>
            </div>

            <div className={styles.iconContainer}>
              <svg
                className={styles.sunCore}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org"
              >
                <g className={styles.rays}>
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </g>
              </svg>
            </div>
          </div>
          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Ветер</span>
              <span className={styles.detailValueLoad}>
                <svg
                  className={styles.windIcon}
                  style={{ transform: `rotate:0deg` }}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
                </svg>
                <p></p>
                м/с
              </span>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Влажность</span>
              <span className={styles.detailValueLoad}>
                💧<p></p> %
              </span>
            </div>

            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Давление</span>
              <span className={styles.detailValueLoad}>
                ⏲ <p></p>мм
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default CurrentDay;
