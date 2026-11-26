import React from "react";
import { Link } from "react-router-dom";

const Country = ({ flag, countryName, id, capital, population }) => {
  const isDisputed = !(flag.url_svg && flag.url_svg !== "");

  return (
    <article className="country">
      <div className="img-container">
        {!isDisputed ? (
          <Link to={`/country/${id}`}>
            <img
              src={flag.url_svg}
              alt={countryName}
              className="flag-more-info"
            />
          </Link>
        ) : (
          <img src="flag-not-found.webp" alt={countryName} />
        )}
      </div>
      <div className="country-footer">
        <div className="text-wrapper">
          <h3>{countryName.replace(" and ", " & ")}</h3>
          <p>
            <span>Capital:</span> {capital}
          </p>
          <p>
            <span>Population:</span>{" "}
            {population.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
          </p>
        </div>
        {!isDisputed && (
          <Link to={`/country/${id}`} className="btn btn-primary">
            more info
          </Link>
        )}
      </div>
    </article>
  );
};

export default Country;
