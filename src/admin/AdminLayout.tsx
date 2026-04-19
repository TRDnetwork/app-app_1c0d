import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const sidebarItems = [
  { name: 'Dashboard', path: '/admin' },
  { name: 'Projects', path: '/admin/projects' },
  { name: 'Prints', path: '/admin/prints' },
  { name: 'Contact Messages', path: '/admin/messages' },
  { name: 'Users', path: '/admin/users' },
  { name: 'Audit Log', path: '/admin/audit' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? '250px' : '70px' }}
        className="border-r border-slate-700 bg-slate-800/80 backdrop-blur-md flex flex-col"
      >
        <div className="p-4 border-b border-slate-700">
          <Link to="/admin" className="font-bold text-lg text-purple-400 flex items-center">
            {sidebarOpen && <span>TRD Admin</span>}
            {!sidebarOpen && <span>TRGL</span>}
          </Link>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                location.pathname === item.path
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span className="mr-3">●</span>
              {sidebarOpen && item.name}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 m-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded"
        >
          {sidebarOpen ? '❮' : '❯'}
        </button>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-slate-800/80 border-b border-slate-700 backdrop-blur-md px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-cyan-400">
              {sidebarItems.find((i) => i.path === location.pathname)?.name || 'Admin'}
            </h1>
            <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm">
              Logout
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 bg-slate-900/50">{children}</main>
      </div>
    </div>
  );
}