import CountrySelector from "./components/CountrySelector";
import GlobalStats from "./components/GlobalStats";
import React from "react"
import { useEffect, useState } from "react";
import GlobalSummary from "./components/GlobalSummary";
import StatsCards from "./components/StatsCards";
import StatsTable from "./components/StatsTable";
import Loader from "./components/Loader";

function App() {
  const [countries, setCountries] = useState([]);
  const [selected, setSelected] = useState("India");
  const [data, setData] = useState({});
  const [global, setGlobal] = useState({});
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("card");


  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then(res => res.json())
      .then(result => setCountries(result));
  }, []);


  useEffect(() => {
    setLoading(true);
    fetch(`https://disease.sh/v3/covid-19/countries/${selected}`)
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      });
  }, [selected]);


  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/all")
      .then(res => res.json())
      .then(result => setGlobal(result));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center">
        COVID-19 Dashboard
      </h1>

      <GlobalSummary global={global} />

      <div className="flex justify-center mt-6">
        <select
          className="p-2 rounded-lg border"
          onChange={(e) => setSelected(e.target.value)}
        >
          {countries.map((country) => (
            <option key={country.country} value={country.country}>
              {country.country}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => setView("card")}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Card View
        </button>
        <button
          onClick={() => setView("table")}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg"
        >
          Table View
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : view === "card" ? (
        <StatsCards data={data} />
      ) : (
        <StatsTable data={data} />
      )}
    </div>
  );
}

export default App;