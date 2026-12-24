import CrudManager from '../../components/admin/CrudManager.jsx'

const fields = [
  { key: 'name', label: 'Name (English)', required: true },
  { key: 'nameSi', label: 'Name (Sinhala)' },
  { key: 'category', label: 'Category', type: 'select', options: ['Apparel', 'Accessories', 'Collectibles', 'Digital'], defaultValue: 'Apparel' },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'price', label: 'Price (LKR)', type: 'number', required: true },
  { key: 'image', label: 'Product Image', type: 'image', required: true },
  { key: 'stock', label: 'Stock', type: 'number', defaultValue: 0 },
  { key: 'sizes', label: 'Sizes (one per line)', type: 'array' },
  { key: 'order', label: 'Sort Order', type: 'number' },
  { key: 'isPublished', label: 'Published', type: 'checkbox', defaultValue: true },
]

export default function MerchandisePage() {
  return (
    <CrudManager
      title="Merchandise"
      endpoint="content/merchandise"
      fields={fields}
      columns={[
        { key: 'name', label: 'Name', render: (i) => <span>{i.nameSi || i.name}{i.nameSi && <span className="block text-xs text-ivory/40">{i.name}</span>}</span> },
        { key: 'category', label: 'Category' },
        { key: 'price', label: 'Price', render: (i) => `LKR ${i.price?.toLocaleString()}` },
        { key: 'stock', label: 'Stock' },
        { key: 'isPublished', label: 'Status', render: (i) => (i.isPublished ? 'Published' : 'Draft') },
      ]}
    />
  )
}
