import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { usePlaces } from "../contexts/PlacesContext";
import BackButton from "./BackButton";
import styles from "./PlaceDetails.module.css";
import Spinner from "./Spinner";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function PlaceDetails() {
  const { id } = useParams();
  const { getPlace, activePlace, isLoading } = usePlaces();

  useEffect(
    function () {
      getPlace(id);
    },
    [id, getPlace]
  );

  const { cityName, emoji, date, notes } = activePlace;

  if (isLoading) return <Spinner />;

  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h6>Place name</h6>
        <h3>
          <span>{emoji}</span> {cityName}
        </h3>
      </div>

      <div className={styles.row}>
        <h6>You went to {cityName} on</h6>
        <p>{formatDate(date || null)}</p>
      </div>

      {notes && (
        <div className={styles.row}>
          <h6>Your notes</h6>
          <p>{notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6>Learn more</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${cityName}`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {cityName} on Wikipedia &rarr;
        </a>
      </div>

      <div>
        <BackButton />
      </div>
    </div>
  );
}

export default PlaceDetails;
