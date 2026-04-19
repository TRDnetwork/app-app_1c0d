import { useState } from 'react';
import CRUDTable from './CRUDTable';

const mockMessages = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    message: 'Love your work! Can we collaborate?',
    createdAt: '2023-10-05T10:30:00Z',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    message: 'Need a logo for my new startup.',
    createdAt: '2023-10-04T15:20:00Z',
  },
];

export default function MessageCRUD() {
  const [messages, setMessages] = useState(mockMessages);

  const handleCreate = () => {
    alert('Cannot create messages manually');
  };

  const handleEdit = (id: string) => {
    alert(`View message ${id}`);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this message?')) {
      setMessages(messages.filter((m) => m.id !== id));
    }
  };

  return (
    <CRUDTable
      title="Contact Messages"
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'message', label: 'Message' },
        { key: 'createdAt', label: 'Received', type: 'date' },
      ]}
      data={messages}
      onCreate={handleCreate}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
}