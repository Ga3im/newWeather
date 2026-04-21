import { useState } from "react";

import styles from "./Forecast.module.css";
import { SnowIcon } from "../Icons/Snow";
import { FogIcon } from "../Icons/Fog";
import { CloudsIcon } from "../Icons/Clouds";
import { ThunderstormIcon } from "../Icons/Storm";
import { RainIcon } from "../Icons/Rain";
import { SunIcon } from "../Icons/Sun";
import type { forecastType } from "../WeatherPage/WeatherPage";

type ForecastListType = {
  forecast: forecastType[];
  weatherDaysLoading: boolean;
};

export const ForecastList = ({
  forecast,
  weatherDaysLoading,
}: ForecastListType) => {
  const [forecastInfo, setForecastInfo] = useState<forecastType | null>(null);
  const [selectedDay, setSelectedDay] = useState<string>("");
  const groupForecastByDay = (forecastList: forecastType[]) => {
    return forecastList.reduce((acc: any, item) => {
      const date = new Date(item.dt_txt).toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
      });

      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(item);
      return acc;
    }, {});
  };

  const getWeatherIcon = (
    weatherDes: string,
    description: string,
    hourData: forecastType
  ) => {
    weatherDes = weatherDes.toLocaleLowerCase();

    switch (weatherDes) {
      case "snow":
        return (
          <SnowIcon
            isStatic={hourData === forecastInfo ? false : true}
            description={description}
          />
        );
      case "fog":
        return <FogIcon isStatic={hourData === forecastInfo ? false : true} />;
      case "clouds":
        return (
          <CloudsIcon
            isStatic={hourData === forecastInfo ? false : true}
            description={description}
          />
        );
      case "thunderstorm":
        return (
          <ThunderstormIcon
            isStatic={hourData === forecastInfo ? false : true}
          />
        );
      case "rain":
        return (
          <RainIcon
            isStatic={hourData === forecastInfo ? false : true}
            description={description}
          />
        );
      case "clear":
        return <SunIcon isStatic={hourData === forecastInfo ? false : true} />;
      default:
        return <SunIcon isStatic={hourData === forecastInfo ? false : true} />;
    }
  };

  const groupedData = groupForecastByDay(forecast);

  const infoForecast = (forecastData: forecastType, day: string) => {
    setSelectedDay(day);
    if (forecastData !== forecastInfo) {
      setForecastInfo(forecastData);
    } else {
      setForecastInfo(null);
    }
  };

  console.log(forecastInfo);

  return (
    <div className={styles.container}>
      {!weatherDaysLoading ? (
        <>
          <div className={styles.daySectionLoad}>
            <p></p>
            <div className={styles.loadList}>
              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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

              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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

              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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
              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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
          </div>
          <div className={styles.daySectionLoad}>
            <p></p>
            <div className={styles.loadList}>
              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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

              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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

              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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
              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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
          </div>
          <div className={styles.daySectionLoad}>
            <p></p>
            <div className={styles.loadList}>
              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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

              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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

              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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
              <div className={styles.iconContainer}>
                <svg
                  className={styles.iconLoad}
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
          </div>
        </>
      ) : (
        <>
          {Object.entries(groupedData).map(([day, items]: [string, any]) => (
            <section key={day} className={styles.daySection}>
              <h3 className={styles.dayTitle}>{day}</h3>

              <div className={styles.hourlyList}>
                {items.map((hourData: forecastType) => (
                  <div>
                    <div
                      onClick={() => infoForecast(hourData, day)}
                      key={hourData.dt}
                      className={
                        forecastInfo === hourData
                          ? styles.hourCardOpen
                          : styles.hourCard
                      }
                    >
                      <div>
                        <span className={styles.time}>
                          {hourData.dt_txt.split(" ")[1].slice(0, 5)}
                        </span>

                        <div className={styles.iconContent}>
                          <div className={styles.icon}>
                            {getWeatherIcon(
                              hourData.weather[0].main,
                              hourData.weather[0].description,
                              hourData
                            )}
                          </div>

                          <span className={styles.temp}>
                            {Math.round(hourData.main.temp - 273.15)}°
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className={styles.forecastDekstop}>
                      {forecastInfo === hourData && (
                        <div className={styles.forecastInfo}>
                          <div className={styles.detailItem}>
                            <span className={styles.detailLabel}>
                              Ощущается как
                            </span>
                            <span className={styles.detailValue}>
                              <svg
                                xmlns="http://www.w3.org"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              >
                                <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path>
                              </svg>
                              {forecastInfo &&
                                Math.round(
                                  forecastInfo.main.feels_like - 273.15
                                )}{" "}
                              °C
                            </span>
                          </div>

                          {forecastInfo && (
                            <>
                              <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>
                                  Ветер
                                </span>
                                <span className={styles.detailValue}>
                                  <svg
                                    className={styles.windIcon}
                                    style={{
                                      transform: `rotate(${forecastInfo.wind.deg}deg)`,
                                    }}
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                  >
                                    <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
                                  </svg>
                                  {forecastInfo.wind.speed} м/с
                                </span>
                              </div>

                              <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>
                                  Влажность
                                </span>
                                <span className={styles.detailValue}>
                                  💧 {forecastInfo.main.humidity}%
                                </span>
                              </div>

                              <div className={styles.detailItem}>
                                <span className={styles.detailLabel}>
                                  Давление
                                </span>
                                <span className={styles.detailValue}>
                                  ⏲{" "}
                                  {Math.round(
                                    forecastInfo.main.pressure * 0.75006
                                  )}{" "}
                                  мм
                                </span>
                              </div>

                              {(forecastInfo.snow || forecastInfo.rain) && (
                                <div className={styles.detailItem}>
                                  <span className={styles.detailLabel}>
                                    Осадки
                                  </span>
                                  <span className={styles.detailValue}>
                                    {forecastInfo.snow
                                      ? `❄️ ${forecastInfo.snow["3h"]}мм`
                                      : ""}
                                    {forecastInfo.rain
                                      ? `💧 ${forecastInfo.rain["3h"]}мм`
                                      : ""}
                                  </span>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.forecastMobile}>
                {forecastInfo && selectedDay === day && (
                  <div className={styles.forecastInfo}>
                    <div className={styles.detailItem}>
                      <span className={styles.detailLabel}>Ощущается как</span>
                      <span className={styles.detailValue}>
                        <svg
                          xmlns="http://www.w3.org"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path>
                        </svg>
                        {forecastInfo &&
                          Math.round(
                            forecastInfo.main.feels_like - 273.15
                          )}{" "}
                        °C
                      </span>
                    </div>

                    {forecastInfo && (
                      <>
                        <div className={styles.detailItem}>
                          <span className={styles.detailLabel}>Ветер</span>
                          <span className={styles.detailValue}>
                            <svg
                              className={styles.windIcon}
                              style={{
                                transform: `rotate(${forecastInfo.wind.deg}deg)`,
                              }}
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                            >
                              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
                            </svg>
                            {forecastInfo.wind.speed} м/с
                          </span>
                        </div>

                        <div className={styles.detailItem}>
                          <span className={styles.detailLabel}>Влажность</span>
                          <span className={styles.detailValue}>
                            💧 {forecastInfo.main.humidity}%
                          </span>
                        </div>

                        <div className={styles.detailItem}>
                          <span className={styles.detailLabel}>Давление</span>
                          <span className={styles.detailValue}>
                            ⏲ {Math.round(forecastInfo.main.pressure * 0.75006)}{" "}
                            мм
                          </span>
                        </div>

                        {(forecastInfo.snow || forecastInfo.rain) && (
                          <div className={styles.detailItem}>
                            <span className={styles.detailLabel}>Осадки</span>
                            <span className={styles.detailValue}>
                              {forecastInfo.snow
                                ? `❄️ ${forecastInfo.snow["3h"]}мм`
                                : ""}
                              {forecastInfo.rain
                                ? `💧 ${forecastInfo.rain["3h"]}мм`
                                : ""}
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
};
