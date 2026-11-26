export const getCountryCapital = (capitals) =>
  capitals.length === 1
    ? capitals[0].name
    : capitals.length !== 0
      ? capitals.find((c) => c.attributes.primary === true)
        ? capitals.find((c) => c.attributes.primary === true).name
        : capitals.find((c) => c.attributes.constitutional === true)
          ? capitals.find((c) => c.attributes.constitutional === true).name
          : capitals.find((c) => c.attributes.administrative === true)
            ? capitals.find((c) => c.attributes.administrative === true).name
            : capitals.find((c) => c.attributes.legislative === true)
              ? capitals.find((c) => c.attributes.legislative === true).name
              : ""
      : "n/a";
