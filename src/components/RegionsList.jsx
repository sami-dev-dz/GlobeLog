import Spinner from "./Spinner";
import styles from "./RegionsList.module.css";
import RegionItem from "./RegionItem";
import Message from "./Message";
import { usePlaces } from "../contexts/PlacesContext";

function RegionsList() {
  const { places, isLoading } = usePlaces();

  if (isLoading) return <Spinner />;

  if (!places.length)
    return (
      <Message message="Add your first place by clicking on a place on the map" />
    );

  const regions = places.reduce((arr, place) => {
    if (!arr.map((el) => el.region).includes(place.country))
      return [...arr, { region: place.country, emoji: place.emoji }];
    else return arr;
  }, []);

  return (
    <ul className={styles.countryList}>
      {regions.map((regionObj) => (
        <RegionItem regionObj={regionObj} key={regionObj.region} />
      ))}
    </ul>
  );
}

export default RegionsList;
