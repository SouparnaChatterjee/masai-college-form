import React, { useReducer, useState } from "react";

const initialState = {
  name: "",
  establishment_year: "",
  address: {
    building: "",
    street: "",
    city: {
      name: "",
      locality: {
        pinCode: "",
        landmark: "",
      },
    },
    state: "",
    coordinates: { latitude: "", longitude: "" },
  },
  courses_offered: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_YEAR":
      return { ...state, establishment_year: action.payload };
    case "SET_BUILDING":
      return { ...state, address: { ...state.address, building: action.payload } };
    case "SET_STREET":
      return { ...state, address: { ...state.address, street: action.payload } };
    case "SET_CITY":
      return {
        ...state,
        address: { ...state.address, city: { ...state.address.city, name: action.payload } },
      };
    case "SET_PINCODE":
      return {
        ...state,
        address: {
          ...state.address,
          city: { ...state.address.city, locality: { ...state.address.city.locality, pinCode: action.payload } },
        },
      };
    case "SET_LANDMARK":
      return {
        ...state,
        address: {
          ...state.address,
          city: { ...state.address.city, locality: { ...state.address.city.locality, landmark: action.payload } },
        },
      };
    case "SET_STATE":
      return { ...state, address: { ...state.address, state: action.payload } };
    case "SET_LAT":
      return {
        ...state,
        address: { ...state.address, coordinates: { ...state.address.coordinates, latitude: action.payload } },
      };
    case "SET_LON":
      return {
        ...state,
        address: { ...state.address, coordinates: { ...state.address.coordinates, longitude: action.payload } },
      };
    case "SET_COURSES":
      return { ...state, courses_offered: action.payload.split(",") };
    case "reset":
      return initialState;
    default:
      throw new Error("invalid action type");
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    dispatch({ type: "reset" });
    setSubmitted(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>College Form</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="College Name" value={state.name} onChange={(e) => dispatch({ type: "SET_NAME", payload: e.target.value })} /><br />
        <input placeholder="Establishment Year" value={state.establishment_year} onChange={(e) => dispatch({ type: "SET_YEAR", payload: e.target.value })} /><br />
        <input placeholder="Building" value={state.address.building} onChange={(e) => dispatch({ type: "SET_BUILDING", payload: e.target.value })} /><br />
        <input placeholder="Street" value={state.address.street} onChange={(e) => dispatch({ type: "SET_STREET", payload: e.target.value })} /><br />
        <input placeholder="City" value={state.address.city.name} onChange={(e) => dispatch({ type: "SET_CITY", payload: e.target.value })} /><br />
        <input placeholder="Pin Code" value={state.address.city.locality.pinCode} onChange={(e) => dispatch({ type: "SET_PINCODE", payload: e.target.value })} /><br />
        <input placeholder="Landmark" value={state.address.city.locality.landmark} onChange={(e) => dispatch({ type: "SET_LANDMARK", payload: e.target.value })} /><br />
        <input placeholder="State" value={state.address.state} onChange={(e) => dispatch({ type: "SET_STATE", payload: e.target.value })} /><br />
        <input placeholder="Latitude" value={state.address.coordinates.latitude} onChange={(e) => dispatch({ type: "SET_LAT", payload: e.target.value })} /><br />
        <input placeholder="Longitude" value={state.address.coordinates.longitude} onChange={(e) => dispatch({ type: "SET_LON", payload: e.target.value })} /><br />
        <input placeholder="Courses (comma separated)" value={state.courses_offered.join(",")} onChange={(e) => dispatch({ type: "SET_COURSES", payload: e.target.value })} /><br />
        <button type="submit">Submit</button>
        <button type="button" onClick={handleReset}>Reset</button>
      </form>

      {error && <div style={{ color: "red" }}>{error}</div>}

      {submitted ? (
        <div style={{ marginTop: "20px" }}>
          <h3>Submitted College Details:</h3>
          <pre>{JSON.stringify(state, null, 2)}</pre>
        </div>
      ) : (
        <div style={{ marginTop: "20px" }}>No College Details Found</div>
      )}
    </div>
  );
}

export default App;
