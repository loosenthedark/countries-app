import React from "react";
import { useGlobalContext } from "../context";

const Continents = () => {
  const { fetchCountries } = useGlobalContext();
  return (
    <>
      <div className="btn-container">
        <button
          className="filter-btn btn-all"
          onClick={() => fetchCountries("all")}
        >
          All{" "}
        </button>{" "}
      </div>{" "}
      <div className="btn-container-wrapper">
        <div className="btn-container">
          <button
            className="filter-btn"
            onClick={() => fetchCountries("Africa")}
          >
            Africa{" "}
          </button>{" "}
          <button
            className="filter-btn"
            onClick={() => fetchCountries("Americas")}
          >
            Americas{" "}
          </button>{" "}
          <button
            className="filter-btn"
            onClick={() => fetchCountries("Antarctic")}
          >
            Antarctic{" "}
          </button>{" "}
        </div>{" "}
        <div className="btn-container">
          <button className="filter-btn" onClick={() => fetchCountries("Asia")}>
            Asia{" "}
          </button>{" "}
          <button
            className="filter-btn"
            onClick={() => fetchCountries("Europe")}
          >
            Europe{" "}
          </button>{" "}
          <button
            className="filter-btn"
            onClick={() => fetchCountries("Oceania")}
          >
            Oceania{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <div className="btn-container">
        <button
          className="filter-btn btn-disputed"
          onClick={() => fetchCountries("disputed")}
        >
          Disputed{" "}
        </button>{" "}
      </div>{" "}
    </>
  );
};

export default Continents;
