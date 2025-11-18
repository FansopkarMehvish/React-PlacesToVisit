import React, { useEffect, useState } from "react";
import { getCities, getPlacesByCity } from "./services/placeService";
import "./Places.css";

function Places() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    getCities().then((res) => {
      setCities(res.data);      // axios → res.data
    });
  }, []);

  const handleSelect = (e) => {
    const city = e.target.value;
    setSelectedCity(city);

    getPlacesByCity(city).then((res) => {
      setPlaces(res.data);      // axios → res.data
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Select a City</h2>

        <select className="dropdown" onChange={handleSelect}>
          <option value="">Select City</option>
          {cities.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        {places.length > 0 && (
          <div className="places-box">
            <h3 className="subtitle">Places to Visit in {selectedCity}</h3>

            <ul className="place-list">
              {places.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Places;
