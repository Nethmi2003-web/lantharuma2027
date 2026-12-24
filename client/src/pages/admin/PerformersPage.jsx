import CrudManager from '../../components/admin/CrudManager.jsx'

const fields = [
  { key: 'name', label: 'Name (English)', required: true },
  { key: 'nameSi', label: 'Name (Sinhala)' },
  { key: 'category', label: 'Category', type: 'select', options: ['Music', 'Dance', 'Drama', 'Comedy', 'Cultural', 'Other'], required: true },
  { key: 'bio', label: 'Bio', type: 'textarea' },
  { key: 'bioSi', label: 'Bio (Sinhala)', type: 'textarea' },
  { key: 'image', label: 'Photo', type: 'image' },
  { key: 'performanceDate', label: 'Performance Date', type: 'date' },
  { key: 'stage', label: 'Stage' },
  { key: 'order', label: 'Sort Order', type: 'number' },
  { key: 'isFeatured', label: 'Featured on homepage', type: 'checkbox' },
  { key: 'isPublished', label: 'Published', type: 'checkbox', defaultValue: true },
]

export default function PerformersPage() {
  return (
    <CrudManager
      title="Performers"
      endpoint="content/performers"
      fields={fields}
      columns={[
        { key: 'name', label: 'Name', render: (i) => <span>{i.nameSi || i.name}{i.nameSi && <span className="block text-xs text-ivory/40">{i.name}</span>}</span> },
        { key: 'category', label: 'Category' },
        { key: 'stage', label: 'Stage' },
        { key: 'isFeatured', label: 'Featured', render: (i) => (i.isFeatured ? '★' : '—') },
        { key: 'isPublished', label: 'Status', render: (i) => (i.isPublished ? 'Published' : 'Draft') },
      ]}
    />
  )
}
