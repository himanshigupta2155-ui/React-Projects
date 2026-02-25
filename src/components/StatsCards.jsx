
//import React from"react";
export default function StatsCards({ data }) {
  const severity =
    data.cases > 1000000 ? "text-red-600" : "text-green-600";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="font-semibold">Total Cases</h2>
        <p className={`text-2xl font-bold ${severity}`}>
          {data.cases?.toLocaleString()}
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="font-semibold">Deaths</h2>
        <p className="text-2xl font-bold text-red-600">
          {data.deaths?.toLocaleString()}
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="font-semibold">Recovered</h2>
        <p className="text-2xl font-bold text-green-600">
          {data.recovered?.toLocaleString()}
        </p>
      </div>
    </div>
  );
}