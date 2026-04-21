import styles from "./Fog.module.css";

interface Props {
  isStatic?: boolean;
}

export const FogIcon = ({ isStatic = false }: Props) => {
  const containerClass = isStatic ? styles.static : "";

  return (
      <svg
        className={containerClass}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org"
      >

        <line
          className={`${styles.fogLine} ${styles.lineTop}`}
          x1="7"
          y1="9"
          x2="17"
          y2="9"
        />

        <line
          className={`${styles.fogLine} ${styles.lineMid}`}
          x1="4"
          y1="13"
          x2="20"
          y2="13"
        />


        <line
          className={`${styles.fogLine} ${styles.lineLow}`}
          x1="6"
          y1="17"
          x2="18"
          y2="17"
        />
      </svg>
  );
};
