import styles from "./Storm.module.css";

interface ThunderstormIconProps {
  isStatic?: boolean;
}

export const ThunderstormIcon = ({ isStatic = false }: ThunderstormIconProps) => {
  const containerClass = `${styles.container} ${isStatic ? styles.static : ""}`;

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

      <line
        className={`${styles.rainDrop} ${styles.dropLeft}`}
        x1="6"
        y1="19"
        x2="6"
        y2="21"
      />
      <line
        className={`${styles.rainDrop} ${styles.dropRight}`}
        x1="18"
        y1="19"
        x2="18"
        y2="21"
      />

      <path className={styles.bolt} d="M13 14l-3 4h4l-2 5" />
    </svg>
  );
};
