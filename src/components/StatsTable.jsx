

export default function StatsTable({ data }) {
  return (
    <div className="mt-8 overflow-x-auto">
      <table className="min-w-full bg-white rounded-xl shadow-md">
        <thead>
          <tr className="bg-gray-200 text-gray-700">
            <th className="p-3">Cases</th>
            <th className="p-3">Deaths</th>
            <th className="p-3">Recovered</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-center">
            <td className="p-3">{data.cases?.toLocaleString()}</td>
            <td className="p-3 text-red-600">
              {data.deaths?.toLocaleString()}
            </td>
            <td className="p-3 text-green-600">
              {data.recovered?.toLocaleString()}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}