import { Map, Placemark, YMaps } from "@pbe/react-yandex-maps";
import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import s from "./Map.module.css";
import { getForecatfromCoord, getWeatherfromCoord } from "../../services/api";
import type { dataType, forecastType } from "../WeatherPage/WeatherPage";

type MyMapProp = {
  lat: number;
  lon: number;
  setData: Dispatch<SetStateAction<dataType | null>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setErr: Dispatch<SetStateAction<string>>;
  setForecast: Dispatch<SetStateAction<any>>;
  setWeatherDaysLoading: Dispatch<SetStateAction<boolean>>;
};

export const MyMap = ({
  lat,
  lon,
  setData,
  setErr,
  setIsLoading,
  setForecast,
  setWeatherDaysLoading,
}: MyMapProp) => {
  const mapRef = useRef<any>(null);
  const [isFullMap, setIsFullMap] = useState(false);
  const [windowSize, setWindowSize] = useState(window.innerWidth);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setCenter([lat, lon], 10, { checkZoomRange: true });
    }
  }, [lat, lon]);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullMap(false);
      }
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const openFullMap = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation();
    setIsFullMap(!isFullMap);
  };

  const goToLoaction = (): void => {
    if (mapRef.current) {
      mapRef.current.setCenter([lat, lon], 10, { checkZoomRange: true });
    }
  };

  const selectLocation = async (e: any) => {
    const coords = e.get("coords");
    setIsLoading(true);
    setWeatherDaysLoading(true);
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        getWeatherfromCoord({ lat: coords[0], lon: coords[1] }),
        getForecatfromCoord({ lat: coords[0], lon: coords[1] }),
      ]);
      setData(weatherRes);
      setIsLoading(false);
      const filteredForecast = forecastRes.list.filter((i: forecastType) => {
        const forecastDate = new Date(String(i.dt_txt));
        const hour = forecastDate.getHours();
        return forecastDate > new Date() && [3, 9, 15, 21].includes(hour);
      });
      setForecast(filteredForecast);
      setWeatherDaysLoading(false);
    } catch (error: any) {
      setErr(error.message);
    } finally {
      setIsLoading(false);
      setWeatherDaysLoading(false);
    }
  };

  return (
    <div className={s.content}>
      <div className={s.mapTopContent}>
        <div onClick={openFullMap} className={s.btnIntoMap}>
          {isFullMap ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className={s.icon}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className={s.icon}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 3h6v6M9 21H3v-6M21 9V3M3 15v6h6M21 3l-7 7M3 21l7-7" />
            </svg>
          )}
        </div>
        <div onClick={goToLoaction} className={s.btnIntoMap}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
          >
            <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>
      </div>
      <YMaps>
        <Map
          onClick={selectLocation}
          instanceRef={mapRef}
          defaultState={{ center: [lat, lon], zoom: 5 }}
          width="100%"
          height={isFullMap ? "100vh" : windowSize < 425 ? "180px" : "200px"}
        >
          <Placemark geometry={[lat, lon]} />
        </Map>
      </YMaps>
    </div>
  );
};
