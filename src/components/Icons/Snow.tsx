import styles from "./Snow.module.css";

interface SnowIconProps {
  isStatic?: boolean;
  description: string;
}

export const SnowIcon = ({ isStatic = false, description }: SnowIconProps) => {
  const containerClass = `${styles.container} ${isStatic ? styles.static : ""}`;
  description = description.toLocaleLowerCase();

  const getSnowflake = (description: string) => {
    switch (description) {
      case "небольшой снег":
        return (
          <>
            <g className={`${styles.flake} ${styles.flake1}`}>
              <line x1="9" y1="20" x2="9" y2="23" />
              <line x1="7.5" y1="21.5" x2="10.5" y2="21.5" />
              <line x1="8" y1="20.5" x2="10" y2="22.5" />
              <line x1="10" y1="20.5" x2="8" y2="22.5" />
            </g>
            ;
            <g className={`${styles.flake} ${styles.flake3}`}>
              <line x1="15" y1="20" x2="15" y2="23" />
              <line x1="13.5" y1="21.5" x2="16.5" y2="21.5" />
              <line x1="14" y1="20.5" x2="16" y2="22.5" />
              <line x1="16" y1="20.5" x2="14" y2="22.5" />
            </g>
          </>
        );
      case "снег": {
        return (
          <>
            <g className={`${styles.flake} ${styles.flake1}`}>
              <line x1="6" y1="20" x2="6" y2="23" />
              <line x1="4.5" y1="21.5" x2="7.5" y2="21.5" />
              <line x1="5" y1="20.5" x2="7" y2="22.5" />
              <line x1="7" y1="20.5" x2="5" y2="22.5" />
            </g>
            ;
            <g className={`${styles.flake} ${styles.flake2}`}>
              <line x1="12" y1="21" x2="12" y2="24" />
              <line x1="10.5" y1="22.5" x2="13.5" y2="22.5" />
              <line x1="11" y1="21.5" x2="13" y2="23.5" />
              <line x1="13" y1="21.5" x2="11" y2="23.5" />
            </g>
            ;
            <g className={`${styles.flake} ${styles.flake3}`}>
              <line x1="18" y1="20" x2="18" y2="23" />
              <line x1="16.5" y1="21.5" x2="19.5" y2="21.5" />
              <line x1="17" y1="20.5" x2="19" y2="22.5" />
              <line x1="19" y1="20.5" x2="17" y2="22.5" />
            </g>
            ;
          </>
        );
      }
      case "снег с дождем":
        return (
          <>
            <g stroke="#bae6fd" strokeWidth="0.9" strokeLinecap="round">
              <line x1="6" y1="20.5" x2="6" y2="23.5" />
              <line x1="4.5" y1="22" x2="7.5" y2="22" />
              <line x1="5" y1="21" x2="7" y2="23" />
              <line x1="7" y1="21" x2="5" y2="23" />
            </g>

            <path
              fill="#3b82f6"
              d="M12.5,24 c-0.9,0 -1.6-0.7 -1.6-1.6 c0-1,1.6-2.9,1.6-2.9 s1.6,1.9,1.6,2.9 C14.1,23.3,13.4,24,12.5,24 z"
            />

            <g stroke="#bae6fd" strokeWidth="0.9" strokeLinecap="round">
              <line x1="19" y1="20.5" x2="19" y2="23.5" />
              <line x1="17.5" y1="22" x2="20.5" y2="22" />
              <line x1="18" y1="21" x2="20" y2="23" />
              <line x1="20" y1="21" x2="18" y2="23" />
            </g>
          </>
        );
      default:
        break;
    }
  };
  return (
    <svg
      className={containerClass}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org"
    >
      <path
        className={styles.cloudBase}
        d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.4-1.9-4.3-4.3-4.5C16.9 6.8 14 4.5 10.5 4.5 7.5 4.5 4.9 6.5 4.2 9.3 2.4 10.1 1 11.9 1 14c0 2.8 2.2 5 5 5h11.5z"
      />
      {getSnowflake(description)}
    </svg>
  );
};
