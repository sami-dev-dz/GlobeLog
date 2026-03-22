import {
  createContext,
  useEffect,
  useContext,
  useReducer,
  useCallback,
  useMemo,
} from "react";

const BASE_URL = "http://localhost:9000";

const PlacesContext = createContext();

const initialState = {
  places: [],
  isLoading: false,
  activePlace: {},
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };

    case "places/loaded":
      return {
        ...state,
        isLoading: false,
        places: action.payload,
      };

    case "place/loaded":
      return { ...state, isLoading: false, activePlace: action.payload };

    case "place/created":
      return {
        ...state,
        isLoading: false,
        places: [...state.places, action.payload],
        activePlace: action.payload,
      };

    case "place/deleted":
      return {
        ...state,
        isLoading: false,
        places: state.places.filter((place) => place.id !== action.payload),
        activePlace: {},
      };

    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    default:
      throw new Error("Unknown action type");
  }
}

function PlacesProvider({ children }) {
  const [{ places, isLoading, activePlace, error }, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(function () {
    async function fetchPlaces() {
      dispatch({ type: "loading" });

      try {
        const res = await fetch(`${BASE_URL}/cities`); // keep the mock api endpoint
        const data = await res.json();
        dispatch({ type: "places/loaded", payload: data });
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading places...",
        });
      }
    }
    fetchPlaces();
  }, []);

  const getPlace = useCallback(
    async function getPlace(id) {
      if (Number(id) === activePlace.id) return;

      dispatch({ type: "loading" });

      try {
        const res = await fetch(`${BASE_URL}/cities/${id}`);
        const data = await res.json();
        dispatch({ type: "place/loaded", payload: data });
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading the place...",
        });
      }
    },
    [activePlace.id]
  );

  const createPlace = useCallback(async function createPlace(newPlace) {
    dispatch({ type: "loading" });

    try {
      const res = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        body: JSON.stringify(newPlace),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();

      dispatch({ type: "place/created", payload: data });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error creating the place...",
      });
    }
  }, []);

  const removePlace = useCallback(async function removePlace(id) {
    dispatch({ type: "loading" });

    try {
      await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });

      dispatch({ type: "place/deleted", payload: id });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error deleting the place...",
      });
    }
  }, []);

  const value = useMemo(() => {
    return {
      places,
      isLoading,
      activePlace,
      error,
      getPlace,
      createPlace,
      removePlace,
    };
  }, [places, isLoading, activePlace, error, getPlace, createPlace, removePlace]);

  return (
    <PlacesContext.Provider value={value}>
      {children}
    </PlacesContext.Provider>
  );
}

function usePlaces() {
  const context = useContext(PlacesContext);
  if (context === undefined)
    throw new Error("PlacesContext was used outside the PlacesProvider");
  return context;
}

export { PlacesProvider, usePlaces };
