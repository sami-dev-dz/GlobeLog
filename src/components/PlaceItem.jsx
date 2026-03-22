import { Link } from "react-router-dom";
import { usePlaces } from "../contexts/PlacesContext";
import React, { memo } from "react";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

const PlaceItem = memo(function PlaceItem({ place }) {
  const { activePlace, removePlace } = usePlaces();
  const { cityName, emoji, date, id, position } = place;

  function handleClick(e) {
    e.preventDefault();
    removePlace(id);
  }

  return (
    <li>
      <Link
        className={`cityItem ${id === activePlace.id ? "cityItem--active" : ""}`}
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
      >
        <span className="emoji">{emoji}</span>
        <h3 className="name">{cityName}</h3>
        <time className="date">({formatDate(date)})</time>
        <button className="deleteBtn" onClick={handleClick}>
          &times;
        </button>
      </Link>
    </li>
  );
});

export default PlaceItem;
