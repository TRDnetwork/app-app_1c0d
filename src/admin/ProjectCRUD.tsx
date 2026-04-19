import { useState } from 'react';
import CRUDTable from './CRUDTable';

const mockProjects = [
  {
    id: '1',
    title: 'Neon Dreams',
    category: 'Illustration',
    image: 'https://via.placeholder.com/150/1a1a23/9d4edd?text=Neon',
    description: 'Vibrant digital illustration with neon glow effects.',
  },
  {
    id: '2',
    title: 'Urban Pulse',
    category: 'Branding',
    image: 'https://via.placeholder.com/150/1a1a23/00c2ff?text=Urban',
    description: 'Modern brand identity for a tech startup.',
  },
];

export default function ProjectCRUD() {
  const [projects, setProjects] = useState(mockProjects);

  const handleCreate = () => {
    alert('Open project creation modal');
  };

  const handleEdit = (id: string) => {
    alert(`Edit project ${id}`);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this project?')) {
      setProjects(projects.filter((p) => p.id !== id));
    }
  };

  return (
    <CRUDTable
      title="Projects"
      columns={[
        { key: 'image', label: 'Image', type: 'image' },
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'description', label: 'Description' },
      ]}
      data={projects}
      onCreate={handleCreate}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
}