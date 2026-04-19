import { useState } from 'react';

const mockLogs = [
  {
    id: '1',
    user: 'admin@designfolio.com',
    action: 'CREATE',
    resource: 'Project',
    details: 'Created "Neon Dreams"',
    ip: '192.168.1.1',
    timestamp: '2023-10-05T10:30:00Z',
  },
  {
    id: '2',
    user: 'admin@designfolio.com',
    action: 'UPDATE',
    resource: 'Print',
    details: 'Updated price of "Urban Pulse Poster"',
    ip: '192.168.1.1',
    timestamp: '2023-10-05T09:15:00Z',
  },
  {
    id: '3',
    user: 'mod@designfolio.com',
    action: 'DELETE',
    resource: 'Message',
    details: 'Deleted spam message from bot@example.com',
    ip: '45.33.12.99',
    timestamp: '2023-10-05T08:20:00Z',
  },
];

export default function AuditLog() {
  const [logs] = useState(mockLogs);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');

  const filteredLogs = logs.filter((log) => {
    const matchesSearch = search
      ? log.user.toLowerCase().includes(search.toLowerCase()) ||
        log.details.toLowerCase().includes(search.toLowerCase())
      : true;
    const matchesFilter = filter ? log.action === filter : true;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-cyan-400">Audit Log</h2>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search actions or users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white w-full sm:w-48"
        >
          <option value="">All Actions</option>
          <option value="CREATE">Create</option>
          <option value="UPDATE">Update</option>
          <option value="DELETE">Delete</option>
        </select>
      </div>

      {/* Logs Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-700">
            <tr>
              <th className="p-3 text-left text-sm font-semibold">User</th>
              <th className="p-3 text-left text-sm font-semibold">Action</th>
              <th className="p-3 text-left text-sm font-semibold">Resource</th>
              <th className="p-3 text-left text-sm font-semibold">Details</th>
              <th className="p-3 text-left text-sm font-semibold">IP</th>
              <th className="p-3 text-left text-sm font-semibold">Time</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id} className="border-t border-slate-700 hover:bg-slate-700/50">
                <td className="p-3 text-sm">{log.user}</td>
                <td className="p-3">
                  <span
                    className={`inline-block px-2 py-1 rounded text-xs ${
                      log.action === 'CREATE'
                        ? 'bg-green-900/40 text-green-400'
                        : log.action === 'UPDATE'
                        ? 'bg-yellow-900/40 text-yellow-400'
                        : 'bg-red-900/40 text-red-400'
                    }`}
                  >
                    {log.action}
                  </span>
                </td>
                <td className="p-3 text-sm">{log.resource}</td>
                <td className="p-3 text-sm text-slate-300">{log.details}</td>
                <td className="p-3 text-sm text-slate-500">{log.ip}</td>
                <td className="p-3 text-sm text-slate-500">
                  {new Date(log.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}