import styles from "./Clouds.module.css";

interface Props {
  isStatic?: boolean;
  description: string;
}

export const CloudsIcon = ({ isStatic = false, description }: Props) => {
  const containerClass = `${styles.container} ${isStatic ? styles.static : ""}`;
  description = description.toLocaleLowerCase();

  const getCloudsDescription = (description: string) => {
    switch (description) {
      case "небольшая облачность":
        return (
          <>
            <svg
              className={containerClass}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org"
            >
              <circle
                cx="18"
                cy="7"
                r="4"
                fill="#FFD700"
                className={styles.sun}
              />

              <path
                className={styles.cloudBase}
                d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.4-1.9-4.3-4.3-4.5C16.9 6.8 14 4.5 10.5 4.5 7.5 4.5 4.9 6.5 4.2 9.3 2.4 10.1 1 11.9 1 14c0 2.8 2.2 5 5 5h11.5z"
                fill="currentColor"
              />
            </svg>
          </>
        );
      case "переменная облачность": {
        return (
          <>
            <svg
              className={containerClass}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org"
            >
              <circle
                cx="18"
                cy="7"
                r="4"
                fill="#FFD700"
                className={styles.sun}
              />

              <path
                className={styles.cloudBase}
                d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.4-1.9-4.3-4.3-4.5C16.9 6.8 14 4.5 10.5 4.5 7.5 4.5 4.9 6.5 4.2 9.3 2.4 10.1 1 11.9 1 14c0 2.8 2.2 5 5 5h11.5z"
                fill="currentColor"
              />
            </svg>
          </>
        );
      }
      case "облачно с прояснениями": {
        return (
          <>
            <svg fill="#575757" viewBox="0 0 24 24" xmlns="http://www.w3.org">
              <path
                className={styles.cloudBase}
                d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.4-1.9-4.3-4.3-4.5C16.9 6.8 14 4.5 10.5 4.5 7.5 4.5 4.9 6.5 4.2 9.3 2.4 10.1 1 11.9 1 14c0 2.8 2.2 5 5 5h11.5z"
              />
            </svg>
          </>
        );
      }
      case "пасмурно": {
        return (
          <>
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
            </svg>
          </>
        );
      }
      default:
        return (
          <>
            {" "}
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
            </svg>
          </>
        );
    }
  };

  return <> {getCloudsDescription(description)}</>;
};
