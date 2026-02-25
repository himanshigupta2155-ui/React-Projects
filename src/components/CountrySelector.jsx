//import React from "react";

function CountrySelector({ countries, selectedCountry, onChange }) {
  return (

    <div className="mb-12 flex justify-center">

      <p className="text-center mb-2 text-blue-500 text-4xl">
        Select Country
      </p>
      <select
        value={selectedCountry}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl p-3 w-72 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
      >
        <option value="">🌎 Select a Country</option>
        {countries.map((c) => (
          <option key={c.country} value={c.country}>
            {c.country}
          </option>
        ))}
      </select>
    </div>
  )
}

export default CountrySelector;