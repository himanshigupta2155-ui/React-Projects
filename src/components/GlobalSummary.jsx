//import React from"react"
function GlobalSummary({ global }) {
  if (!global || !global.cases) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <div className="bg-blue-100 p-6 rounded-2xl shadow text-center">
        <h2 className="text-lg font-semibold">Global Cases</h2>
        <p className="text-2xl font-bold text-blue-600">
          {global.cases.toLocaleString()}
        </p>
      </div>

      <div className="bg-green-100 p-6 rounded-2xl shadow text-center">
        <h2 className="text-lg font-semibold">Global Recovered</h2>
        <p className="text-2xl font-bold text-green-600">
          {global.recovered.toLocaleString()}
        </p>
      </div>

      <div className="bg-red-100 p-6 rounded-2xl shadow text-center">
        <h2 className="text-lg font-semibold">Global Deaths</h2>
        <p className="text-2xl font-bold text-red-600">
          {global.deaths.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
export default GlobalSummary;