// Country data (REST Countries v3.1 format) is served from /data/countries.json.
// The public REST Countries v3.1 API was shut down, and its v5 API needs a private key,
// so the data ships with the app. Source: https://gitlab.com/restcountries/restcountries
// (countriesV3.1.json, MPL-2.0), trimmed to the fields this app uses.
const DATA_URL = `${process.env.PUBLIC_URL || ""}/data/countries.json`;

let cache = null;

/** Loads every country once and reuses the same promise afterwards. */
export const loadCountries = () => {
  if (!cache) {
    cache = fetch(DATA_URL).then((res) => {
      if (!res.ok) throw new Error(`Could not load countries (${res.status})`);
      return res.json();
    });
    cache.catch(() => {
      cache = null; // allow a retry after a failed load
    });
  }
  return cache;
};

/** One country by its 3-letter code (cca3), or null. */
export const loadCountry = (code) =>
  loadCountries().then((all) => all.find((c) => c.cca3 === String(code).toUpperCase()) || null);
