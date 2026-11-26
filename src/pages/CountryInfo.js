import React, { useState, useEffect } from "react";
import Loading from "../components/Loading";
import { useParams, Link } from "react-router-dom";
import { getCountryCapital } from "../util";

const url = "https://api.restcountries.com/countries/v5";

const CountryInfo = () => {
  const { id } = useParams();

  // Set up initial/default state values...
  const [loading, setLoading] = useState(false);
  const [country, setCountry] = useState(null);

  // With useEffect hook, make sure country info is fetched every time the component renders and/or the id changes by declaring and invoking the fetchCountry function
  useEffect(() => {
    // Toggle Loading to on to tell user we're fetching data:
    setLoading(true);
    async function fetchCountry() {
      try {
        const response = await fetch(`${url}/codes.alpha_3/${id}`, {
          headers: {
            Authorization: `Bearer ${process.env.REACT_APP_REST_COUNTRIES_API_KEY}`,
          },
        });
        const { data } = await response.json();
        if (data) {
          const { objects } = data;
          const countryData = objects[0];
          // Destructing with (some) aliases...
          const {
            area,
            borders,
            codes,
            capitals,
            calling_codes,
            currencies,
            demonym,
            languages,
            flag,
            names,
            population,
            region: location,
            tlds,
          } = countryData;
          const { common: countryName, native: nativeNames } = names;
          const nativeName = nativeNames[Object.keys(nativeNames)[0]]?.common || ""
          const { url_svg: flagURL } = flag;
          const capital = getCountryCapital(capitals);
          const { kilometers: areaKM} = area;
          const { alpha_2: alpha2Code, alpha_3: alpha3Code} = codes;
          const tel = calling_codes[0];
          const domain = tlds[0];
          // Create new country object with simplified property names...
          const newCountry = {
            areaKM,
            borders,
            alpha2Code,
            alpha3Code,
            capital,
            tel,
            currencies,
            demonym,
            languages,
            flagURL,
            countryName,
            nativeName,
            population,
            location,
            domain,
          };
          // Update state value..
          setCountry(newCountry);
        } else {
          setCountry(null);
        }
        // Toggle Loading to off if data fetch succeeds:
        setLoading(false);
      } catch (error) {
        console.log(error);
        // Toggle Loading to off if an error occurs:
        setLoading(false);
      }
    }
    fetchCountry();
  }, [id]);

  // CONDITIONAL RENDERING
  // condition 1: return loading component
  if (loading) {
    return <Loading />;
  }
  // condition 2: return user feedback message in case of empty data (API) endpoint...
  if (!country) {
    return (
      <section className="section error-page">
        <div className="error-container">
          <h1 className="error-heading"> No country found! </h1>
          <Link to="/" className="btn btn-primary">
            Return home
          </Link>
        </div>
      </section>
    );
  }
  // condition 3: destructure and display properties from state value...
  const {
    areaKM,
    borders,
    alpha2Code,
    alpha3Code,
    capital,
    tel,
    flagURL,
    currencies,
    languages,
    countryName,
    nativeName,
    population,
    location,
    domain,
  } = country;

  return (
    <section className="section country-section">
      <h2 className="section-title"> {countryName.replace(" and ", " & ")} </h2>
      <h3 className="section-subtitle"> {nativeName} </h3>
      <div className="country-info">
        <img src={flagURL} alt={countryName} />
        <div className="country-footer">
          <div className="country-info-wrapper">
            <p>
              <span> Capital: </span> {capital}
            </p>
            <p>
              <span> Population: </span>
              {population
                ? population.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                : "n/a"}
            </p>
            <p>
              <span> Area: </span>
              {areaKM
                ? areaKM
                    .toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    .concat(" km²")
                : "n/a"}
            </p>
            <p>
              <span> Currency: </span> {currencies[0]?.name ?? "n/a"}{" "}
              {currencies[0]?.symbol &&
                `(
              ${currencies[0].symbol})`}
            </p>
            <p>
              <span> Language(s): </span>
              {languages.length === 0
                ? "n/a"
                : languages.map((item, index) => {
                    return item && index !== languages.length - 1 ? (
                      <span className="language" key={item.name}>
                        {`${item.name}, `}
                      </span>
                    ) : item && index === languages.length - 1 ? (
                      <span className="language" key={item.name}>
                        {`${item.name}`}
                      </span>
                    ) : null;
                  })}
            </p>
            <p>
              <span> Country codes: </span> {alpha2Code} / {alpha3Code}
            </p>
            <p>
              <span> Calling code: </span> +{tel}
            </p>
            <p>
              <span> Top-level domain: </span> {domain}
            </p>
          </div>
          <div className="country-info-wrapper">
            <p>
              <span> Region: </span> {location}
            </p>
            <p>
              <span> Neighbouring countries: </span>{" "}
              {borders.length === 0 && "none"}
            </p>
            <p className="btn-container neighbours-wrapper">
              {borders.map((item, index) => {
                return item ? (
                  <Link
                    to={`/country/${item}`}
                    className="filter-btn"
                    key={item}
                  >
                    {item}
                  </Link>
                ) : null;
              })}
            </p>
          </div>
          <div className="btn-return-wrapper">
            <Link to="/" className="btn btn-primary btn-return">
              Return home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountryInfo;
