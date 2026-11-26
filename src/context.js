import React, { useState, useContext, useEffect } from 'react';
import { useCallback } from 'react';
import { getCountryCapital } from './util';

const baseURL = 'https://api.restcountries.com/countries/v5';
const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  // set up some basic state values...
  const [loading, setLoading] = useState(true);
  const [countrySearch, setCountrySearch] = useState('all');
  const [countries, setCountries] = useState([]);

  // set up fetch
  const fetchCountries = useCallback(
    async (region) => {
      const regionalURL =
        region && region === "disputed"
          ? baseURL + "/classification.disputed/true"
          : region && region !== "all"
            ? baseURL + "?limit=100&region=" + region
            : baseURL + "?limit=100";
      // Toggle Loading to on to tell user we're fetching data:
      setLoading(true);
      try {
        const response = await fetch(regionalURL, {
          headers: {
            Authorization: `Bearer ${process.env.REACT_APP_REST_COUNTRIES_API_KEY}`,
          },
        });
        const { data } = await response.json();
        const { objects } = data;
        const sorted_data = objects.sort((a, b) => {
          return a.names.common < b.names.common ? -1 : 1;
        });
        // Iterate over array of fetched countries...
        const fetchedCountries = sorted_data.map((country) => {
          // Destructure all relevant property values out of each country object...
          const { codes, flag, names, capitals, population } = country;
          const { alpha_3: alpha3Code } = codes;
          const { common: countryName } = names;
          const capital = getCountryCapital(capitals);
          // Create a new object with simplified property names...
          return {
            id: alpha3Code,
            flag,
            countryName,
            capital,
            population,
          };
        });
        // Update state value with fetched country data...
        // NB: Additional filter for countries with no flags
        setCountries(
          region !== "disputed"
            ? fetchedCountries.filter((fc) => fc.flag.url_svg !== "")
            : fetchedCountries.filter((fc) => fc.flag.url_svg === ""),
        );
        // Toggle Loading to off if data fetch succeeds:
        setLoading(false);
      } catch (error) {
        console.log(error);
        // Toggle Loading to off if an error occurs:
        setLoading(false);
      }
    },
    [],
  );

  // The useEffect hook here invokes the fetchCountries function any time a user types in the search bar (NB: state value is passed into dependency array)
  useEffect(() => {
    fetchCountries();
  }, [countrySearch, fetchCountries]);

  return (
    <AppContext.Provider
      value={{ loading, setCountrySearch, countries, fetchCountries }}
    >
      {' '}
      {children}{' '}
    </AppContext.Provider>
  );
};
// This global hook gives the app's components access to the values listed inside the return statement above
export const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };
