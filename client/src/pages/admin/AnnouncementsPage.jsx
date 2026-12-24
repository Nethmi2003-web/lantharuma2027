import CrudManager from '../../components/admin/CrudManager.jsx'

const fields = [
  { key: 'title', label: 'Title', required: true },
  { key: 'message', label: 'Message', type: 'textarea', required: true },
  { key: 'type', label: 'Type', type: 'select', options: ['info', 'warning', 'event', 'urgent'], defaultValue: 'info' },
  { key: 'startsAt', label: 'Starts At', type: 'date' },
  { key: 'expiresAt', label: 'Expires At', type: 'date' },
  { key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true },
]

export default function AnnouncementsPage() {
  return (
    <CrudManager
      title="Announcements"
      endpoint="content/announcements"
      fields={fields}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'type', label: 'Type', render: (i) => <span className="capitalize">{i.type}</span> },
        { key: 'isActive', label: 'Status', render: (i) => (i.isActive ? 'Active' : 'Inactive') },
        { key: 'createdAt', label: 'Created', render: (i) => new Date(i.createdAt).toLocaleDateString() },
      ]}
    />
  )
}
