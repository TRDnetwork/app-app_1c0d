import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import AdminRoute from './AdminRoute';
import Dashboard from './Dashboard';
import UserManagement from './UserManagement';
import AuditLog from './AuditLog';
import ProjectCRUD from './ProjectCRUD';
import PrintCRUD from './PrintCRUD';
import MessageCRUD from './MessageCRUD';

const container = document.getElementById('admin-root');
const root = createRoot(container!);

root.render(
  <BrowserRouter>
    <Routes>
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout>
              <Dashboard />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/projects"
        element={
          <AdminRoute>
            <AdminLayout>
              <ProjectCRUD />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/prints"
        element={
          <AdminRoute>
            <AdminLayout>
              <PrintCRUD />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/messages"
        element={
          <AdminRoute>
            <AdminLayout>
              <MessageCRUD />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <AdminLayout>
              <UserManagement />
            </AdminLayout>
          </AdminRoute>
        }
      />
      <Route
        path="/admin/audit"
        element={
          <AdminRoute>
            <AdminLayout>
              <AuditLog />
            </AdminLayout>
          </AdminRoute>
        }
      />
    </Routes>
  </BrowserRouter>
);