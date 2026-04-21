import { useEffect, useMemo, useState } from "react";
import S from "./DaylightHours.module.css";

type propDayLightType = {
  sunrise: number;
  sunset: number;
  timezone: number;
};

export const DaylightHours = ({
  sunrise,
  sunset,
  timezone,
}: propDayLightType) => {
  const calculateTime = (offsetInSeconds: number) => {
    const now = new Date();
    const serverTime = new Date(now.getTime() + offsetInSeconds * 1000);

    const h = serverTime.getUTCHours().toString().padStart(2, "0");
    const m = serverTime.getUTCMinutes().toString().padStart(2, "0");

    return `${h}:${m}`;
  };
  const [currentTime, setCurrentTime] = useState<string>(() =>
    calculateTime(timezone)
  );

  const { currentPos, riseTime, setTime, duration } = useMemo(() => {
    const now = Math.floor(Date.now() / 1000);
    const totalDaylight = sunset - sunrise;
    const progress = (now - sunrise) / totalDaylight;
    const currentPos = Math.min(Math.max(progress * 100, -10), 110);

    const format = (ts: number) => {
      const date = new Date((ts + timezone) * 1000);
      return (
        date.getUTCHours() +
        ":" +
        date.getUTCMinutes().toString().padStart(2, "0")
      );
    };

    const diff = sunset - sunrise;
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);

    return {
      currentPos,
      riseTime: format(sunrise),
      setTime: format(sunset),
      duration: `${h}ч ${m}м`,
    };
  }, [sunrise, sunset, timezone]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const serverTime = new Date(now.getTime() + timezone * 1000);

      const hours = serverTime.getUTCHours().toString().padStart(2, "0");
      const minutes = serverTime.getUTCMinutes().toString().padStart(2, "0");

      setCurrentTime(`${hours}:${minutes}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [timezone]);

  const isSunVisible = currentPos >= 0 && currentPos <= 100;

  return (
    <div className={`${S.card}`}>
      <h3 className={S.title}>Световой день</h3>

      <div className={S.visualContainer}>
        <svg className={S.arcSvg} viewBox="0 0 100 60">
          <path
            d="M 5,55 A 45 40 0 0 1 95,55"
            className={S.arcPathBackground}
          />
          <path
            pathLength="100"
            d="M 5,55 A 45 40 0 0 1 95,55"
            className={S.arcPathFill}
            style={{
              opacity: isSunVisible ? 1 : 0,
              strokeDasharray: `${currentPos > 0 ? currentPos : 0} 100`,
            }}
          />
          <circle
            cx={50 + Math.cos(Math.PI + (currentPos / 100) * Math.PI) * 45}
            cy={55 + Math.sin(Math.PI + (currentPos / 100) * Math.PI) * 40}
            r="5"
            fill="#ffce54"
            style={{
              opacity: isSunVisible ? 1 : 0,
              transition: "all 1.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s",
              filter: "drop-shadow(0 0 5px rgba(255, 206, 84, 0.8))",
            }}
          />
        </svg>
        {!isSunVisible && (
          <svg
            className={S.moon}
            xmlns="http://www.w3.org"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="#7a7878"
          >
            <circle cx="12" cy="12" r="10" />
            <circle cx="7" cy="9" r="1.5" fill="rgba(0, 0, 0, 0.2)" />
            <circle cx="16" cy="14" r="2.5" fill="rgba(0,0,0,0.2)" />
            <circle cx="14" cy="7" r="1" fill="rgba(0,0,0,0.2)" />
          </svg>
        )}
        <div className={isSunVisible ? S.currentTime : S.currentTimeNight}>{currentTime}</div>
        <div className={S.horizonLine}></div>
      </div>

      <div className={S.footer}>
        <div className={S.timeBlock}>
          <span className={S.label}>Восход</span>
          <span className={S.value}>{riseTime}</span>
        </div>
        <div className={S.durationBlock}>
          <span className={S.durationValue}>{duration}</span>
        </div>
        <div className={S.timeBlock}>
          <span className={S.label}>Закат</span>
          <span className={S.value}>{setTime}</span>
        </div>
      </div>
    </div>
  );
};
