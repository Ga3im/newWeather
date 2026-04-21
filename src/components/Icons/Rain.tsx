import styles from "./Rain.module.css";

interface Props {
  isStatic?: boolean;
  description: string;
}

export const RainIcon = ({ isStatic = false, description }: Props) => {
  const containerClass = `${styles.container} ${isStatic ? styles.static : ""}`;
  description = description.toLocaleLowerCase();

  const getRainDescription = (description: string) => {
    switch (description) {
      case "небольшой дождь":
        return (
          <>
            <path
              fill="#3b82f6"
              d="M11.5,24 c-0.9,0 -1.6-0.7 -1.6-1.6 c0-1,1.6-2.9,1.6-2.9 s1.6,1.9,1.6,2.9 C13.1,23.3,12.4,24,11.5,24 z"
            />
          </>
        );
      case "дождь":
        return (
          <>
            <path
              fill="#3b82f6"
              d="M10,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C11.5,23.3,10.8,24,10,24 z"
            />

            <path
              fill="#3b82f6"
              d="M15,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C16.5,23.3,15.8,24,15,24 z"
            />
          </>
        );
      case "сильный дождь":
        return (
          <>
            <path
              fill="#3b82f6"
              d="M7,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C8.5,23.3,7.8,24,7,24 z"
            />

            <path
              fill="#3b82f6"
              d="M12,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C13.5,23.3,12.8,24,12,24 z"
            />
            <path
              fill="#3b82f6"
              d="M17,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C18.5,23.3,17.8,24,17,24 z"
            />
          </>
        );
      case "дождь со снегом":
        return (
          <>
            <path
              fill="#3b82f6"
              d="M10,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C11.5,23.3,10.8,24,10,24 z"
            />
            <g className={`${styles.flake} ${styles.flake3}`}>
              <line x1="15" y1="20" x2="15" y2="23" />
              <line x1="13.5" y1="21.5" x2="16.5" y2="21.5" />
              <line x1="14" y1="20.5" x2="16" y2="22.5" />
              <line x1="16" y1="20.5" x2="14" y2="22.5" />
            </g>
          </>
        );

      default:
        return (
          <>
            <path
              className={styles.rainDrop}
              fill="#3b82f6"
              d="M8,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C9.5,23.3,8.8,24,8,24 z"
            />
            <path
              className={`${styles.rainDrop} ${styles.delay}`}
              fill="#3b82f6"
              d="M16,24 c-0.8,0 -1.5-0.7 -1.5-1.5 c0-1,1.5-2.5,1.5-2.5 s1.5,1.5,1.5,2.5 C17.5,23.3,16.8,24,16,24 z"
            />
          </>
        );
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
      {getRainDescription(description)}
    </svg>
  );
};
