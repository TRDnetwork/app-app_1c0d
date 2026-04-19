import { useState } from 'react';
import CRUDTable from './CRUDTable';

const mockPrints = [
  {
    id: '1',
    name: 'Neon Dreams Print',
    description: 'Limited edition 12x16" archival print',
    price: 45,
    image: 'https://via.placeholder.com/150/1a1a23/9d4edd?text=Neon+Print',
    stock: 12,
  },
  {
    id: '2',
    name: 'Urban Pulse Poster',
    description: 'High-res 18x24" glossy poster',
    price: 35,
    image: 'https://via.placeholder.com/150/1a1a23/00c2ff?text=Urban+Poster',
    stock: 25,
  },
];

export default function PrintCRUD() {
  const [prints, setPrints] = useState(mockPrints);

  const handleCreate = () => {
    alert('Open print creation modal');
  };

  const handleEdit = (id: string) => {
    alert(`Edit print ${id}`);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this print?')) {
      setPrints(prints.filter((p) => p.id !== id));
    }
  };

  return (
    <CRUDTable
      title="Prints"
      columns={[
        { key: 'image', label: 'Image', type: 'image' },
        { key: 'name', label: 'Name' },
        { key: 'description', label: 'Description' },
        { key: 'price', label: 'Price', type: 'number' },
        { key: 'stock', label: 'Stock', type: 'number' },
      ]}
      data={prints}
      onCreate={handleCreate}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
}