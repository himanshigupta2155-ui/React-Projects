//import React from "react"
function GlobalStats({ globalData }) {

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        🌍 Global Statistics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">

        <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-8 rounded-3xl shadow-xl transform hover:scale-105 transition duration-300">
          <p className="text-lg opacity-80">Total Cases</p>
          <p className="text-3xl font-bold mt-2">
            {globalData.cases.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 rounded-3xl shadow-xl transform hover:scale-105 transition duration-300">
          <p className="text-lg opacity-80">Recovered</p>
          <p className="text-3xl font-bold mt-2">
            {globalData.recovered.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-rose-600 p-8 rounded-3xl shadow-xl transform hover:scale-105 transition duration-300">
          <p className="text-lg opacity-80">Deaths</p>
          <p className="text-3xl font-bold mt-2">
            {globalData.deaths.toLocaleString("en-IN")}
          </p>
        </div>

      </div>

    </div>
  );
}

export default GlobalStats;