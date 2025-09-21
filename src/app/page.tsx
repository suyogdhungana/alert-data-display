import { alerts } from "@/lib/data";
import { Alert } from "@/lib/types";
import Link from "next/link";

const AlertListPage = () => {

  const renderRow = (alert: Alert) => (
    <tr
      key={alert.id}
      className="border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-xPurpleLight"
    >
      <td className="p-4 whitespace-nowrap">{alert.id}</td>
      <td className="p-4 whitespace-nowrap">{alert.source_ip}</td>
      <td className="p-4">
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${alert.severity === 'high'
            ? 'bg-red-100 text-red-600'
            : alert.severity === 'medium'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-green-100 text-green-700'
            }`}
        >
          {alert.severity}
        </span>
      </td>
      <td className="hidden md:table-cell p-4 whitespace-nowrap">
        {new Intl.DateTimeFormat('en-US', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }).format(new Date(alert.timestamp))}
      </td>
      <td className="p-4 ">
        <Link
          href={`/alerts/${alert.id}`}
          className="text-sm text-blue-600 hover:underline"
        >
          View Details
        </Link>
      </td>
    </tr>
  );

  const columns = [
    { header: 'Alert ID' },
    { header: 'Source IP' },
    { header: 'Severity' },
    { header: 'Timestamp', className: 'hidden md:table-cell' },
    { header: '' },
  ];

  return (
    <div className='md:w-11/12 lg:w-5/6 mx-auto'>

      <div className="bg-white p-4 rounded-md md:mx-8 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold">All Alerts</h1>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full mt-4">
            <thead className="text-left text-gray-500 text-sm">
              <tr>
                {columns.map((col, idx) => (
                  <th key={idx} className={`p-4 ${col.className || ''}`}>
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{alerts.map(renderRow)}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AlertListPage;
