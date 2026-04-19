import { useState } from 'react';
import { User } from '../types';

const mockUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active', lastLogin: '2023-10-05T10:30:00Z' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active', lastLogin: '2023-10-04T15:20:00Z' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'suspended', lastLogin: '2023-10-03T09:10:00Z' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'moderator', status: 'active', lastLogin: '2023-10-02T18:45:00Z' },
];

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'suspended' | 'banned'>('all');
  const [inviteEmail, setInviteEmail] = useState('');

  const filteredUsers = users.filter((u) => filter === 'all' || u.status === filter);

  const handleSelectUser = (id: string) => {
    setSelectedUsers((prev) =>
      prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedUsers.length} users?`)) {
      setUsers(users.filter((u) => !selectedUsers.includes(u.id)));
      setSelectedUsers([]);
    }
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteEmail && /\S+@\S+\.\S+/.test(inviteEmail)) {
      alert(`Invite sent to ${inviteEmail}`);
      setInviteEmail('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-cyan-400">User Management</h2>
        <form onSubmit={handleInvite} className="flex gap-2 w-full sm:w-auto">
          <input
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="user@example.com"
            className="px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 text-sm flex-1"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-sm font-medium"
          >
            Invite
          </button>
        </form>
      </div>

      {/* Filters & Bulk Actions */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          className="px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white text-sm w-full sm:w-48"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="banned">Banned</option>
        </select>
        {selectedUsers.length > 0 && (
          <button
            onClick={handleBulkDelete}
            className="px-4 py-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-600 rounded text-sm transition-colors"
          >
            Delete {selectedUsers.length} Selected
          </button>
        )}
      </div>

      {/* Users Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-700">
            <tr>
              <th className="p-3 text-left">
                <input
                  type="checkbox"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedUsers(filteredUsers.map((u) => u.id));
                    } else {
                      setSelectedUsers([]);
                    }
                  }}
                  checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                  className="rounded"
                />
              </th>
              <th className="p-3 text-left text-sm font-semibold">Name</th>
              <th className="p-3 text-left text-sm font-semibold">Email</th>
              <th className="p-3 text-left text-sm font-semibold">Role</th>
              <th className="p-3 text-left text-sm font-semibold">Status</th>
              <th className="p-3 text-left text-sm font-semibold">Last Login</th>
              <th className="p-3 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-t border-slate-700 hover:bg-slate-700/50">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={() => handleSelectUser(user.id)}
                    className="rounded"
                  />
                </td>
                <td className="p-3 text-sm">{user.name}</td>
                <td className="p-3 text-sm text-slate-300">{user.email}</td>
                <td className="p-3">
                  <select
                    value={user.role}
                    onChange={(e) =>
                      setUsers((prev) =>
                        prev.map((u) => (u.id === user.id ? { ...u, role: e.target.value as any } : u))
                      )
                    }
                    className="px-2 py-1 bg-slate-600 border border-slate-500 rounded text-xs"
                  >
                    <option value="user">User</option>
                    <option value="moderator">Moderator</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="p-3">
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs ${
                      user.status === 'active'
                        ? 'bg-green-900/40 text-green-400'
                        : user.status === 'suspended'
                        ? 'bg-yellow-900/40 text-yellow-400'
                        : 'bg-red-900/40 text-red-400'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="p-3 text-sm text-slate-400">
                  {new Date(user.lastLogin).toLocaleDateString()}
                </td>
                <td className="p-3 text-sm space-x-2">
                  <button className="text-purple-400 hover:text-purple-300 text-xs">Edit</button>
                  <button
                    className={`text-xs ${
                      user.status === 'active' ? 'text-red-400 hover:text-red-300' : 'text-green-400 hover:text-green-300'
                    }`}
                  >
                    {user.status === 'active' ? 'Suspend' : 'Activate'}
                  </button>
                  <button className="text-cyan-400 hover:text-cyan-300 text-xs">Impersonate</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}