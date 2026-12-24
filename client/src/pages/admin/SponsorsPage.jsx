import CrudManager from '../../components/admin/CrudManager.jsx'

const fields = [
  { key: 'name', label: 'Sponsor Name', required: true },
  { key: 'tier', label: 'Tier', type: 'select', options: ['platinum', 'gold', 'silver', 'partner', 'media'], defaultValue: 'partner', required: true },
  { key: 'logo', label: 'Logo', type: 'image', required: true },
  { key: 'website', label: 'Website URL' },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'order', label: 'Sort Order', type: 'number' },
  { key: 'isPublished', label: 'Published', type: 'checkbox', defaultValue: true },
]

export default function SponsorsPage() {
  return (
    <CrudManager
      title="Sponsors"
      endpoint="content/sponsors"
      fields={fields}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'tier', label: 'Tier', render: (i) => i.tier?.[0].toUpperCase() + i.tier?.slice(1) },
        { key: 'isPublished', label: 'Status', render: (i) => (i.isPublished ? 'Published' : 'Draft') },
      ]}
    />
  )
}
