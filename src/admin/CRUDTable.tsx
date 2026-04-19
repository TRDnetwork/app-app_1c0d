import { useState } from 'react';

interface CRUDTableProps {
  title: string;
  columns: { key: string; label: string; type?: 'text' | 'number' | 'date' | 'image' }[];
  data: Record<string, any>[];
  onCreate: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function CRUDTable({ title, columns, data, onCreate, onEdit, onDelete }: CRUDTableProps) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' } | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const filteredData = data
    .filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    )
    .sort((a, b) => {
      if (!sort) return 0;
      const aVal = a[sort.key];
      const bVal = b[sort.key];
      if (aVal < bVal) return sort.dir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sort.dir === 'asc' ? 1 : -1;
      return 0;
    });

  const handleSort = (key: string) => {
    if (sort?.key === key) {
      setSort({ key, dir: sort.dir === 'asc' ? 'desc' : 'asc' });
    } else {
      setSort({ key, dir: 'asc' });
    }
  };

  const handleSelectAll = () => {
    if (selected.length === filteredData.length) {
      setSelected([]);
    } else {
      setSelected(filteredData.map((item) => item.id));
    }
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selected.length} items?`)) {
      selected.forEach((id) => onDelete(id));
      setSelected([]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-cyan-400">{title}</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 text-sm flex-1"
          />
          <button
            onClick={onCreate}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-sm font-medium"
          >
            New
          </button>
        </div>
      </div>

      {selected.length > 0 && (
        <button
          onClick={handleBulkDelete}
          className="px-4 py-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-600 rounded text-sm transition-colors"
        >
          Delete {selected.length} Selected
        </button>
      )}

      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-700">
            <tr>
              <th className="p-3 text-left">
                <input
                  type="checkbox"
                  checked={selected.length === filteredData.length && filteredData.length > 0}
                  onChange={handleSelectAll}
                  className="rounded"
                />
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="p-3 text-left text-sm font-semibold cursor-pointer hover:bg-slate-600"
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}
                  {sort?.key === col.key && (
                    <span className="ml-1">{sort.dir === 'asc' ? '▲' : '▼'}</span>
                  )}
                </th>
              ))}
              <th className="p-3 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} className="border-t border-slate-700 hover:bg-slate-700/50">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(item.id)}
                    onChange={() =>
                      setSelected((prev) =>
                        prev.includes(item.id)
                          ? prev.filter((id) => id !== item.id)
                          : [...prev, item.id]
                      )
                    }
                    className="rounded"
                  />
                </td>
                {columns.map((col) => (
                  <td key={col.key} className="p-3 text-sm">
                    {col.type === 'image' ? (
                      <img src={item[col.key]} alt="" className="h-10 w-10 object-cover rounded" />
                    ) : col.type === 'date' ? (
                      new Date(item[col.key]).toLocaleDateString()
                    ) : (
                      item[col.key]
                    )}
                  </td>
                ))}
                <td className="p-3 text-sm space-x-2">
                  <button
                    onClick={() => onEdit(item.id)}
                    className="text-purple-400 hover:text-purple-300 text-xs"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-red-400 hover:text-red-300 text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}