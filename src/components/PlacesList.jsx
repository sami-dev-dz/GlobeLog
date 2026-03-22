import Spinner from "./Spinner";
import styles from "./PlacesList.module.css";
import PlaceItem from "./PlaceItem";
import Message from "./Message";
import { usePlaces } from "../contexts/PlacesContext";

function PlacesList() {
  const { places, isLoading } = usePlaces();

  if (isLoading) return <Spinner />;

  if (!isLoading && !places.length)
    return (
      <Message message="No places logged yet. Click anywhere on the map to add your first destination! 🌍" />
    );

  return (
    <ul className={styles.cityList}>
      {places.map((place) => (
        <PlaceItem place={place} key={place.id} />
      ))}
    </ul>
  );
}

export default PlacesList;
