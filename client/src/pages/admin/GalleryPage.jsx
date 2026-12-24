import CrudManager from '../../components/admin/CrudManager.jsx'

const fields = [
  { key: 'title', label: 'Title' },
  { key: 'mediaType', label: 'Media Type', type: 'select', options: ['image', 'video'], defaultValue: 'image', required: true },
  { key: 'url', label: 'Media URL / base64', type: 'image' },
  { key: 'thumbnail', label: 'Thumbnail URL (videos)', type: 'image' },
  { key: 'category', label: 'Category', type: 'select', options: ['General', 'Performances', 'Behind the Scenes', 'Crowd', 'Food & Culture'], defaultValue: 'General' },
  { key: 'year', label: 'Year', defaultValue: '2027' },
  { key: 'order', label: 'Sort Order', type: 'number' },
  { key: 'isPublished', label: 'Published', type: 'checkbox', defaultValue: true },
]

export default function GalleryPage() {
  return (
    <CrudManager
      title="Gallery"
      endpoint="content/gallery"
      fields={fields}
      columns={[
        { key: 'title', label: 'Title', render: (i) => i.title || '—' },
        { key: 'mediaType', label: 'Type' },
        { key: 'category', label: 'Category' },
        { key: 'isPublished', label: 'Status', render: (i) => (i.isPublished ? 'Published' : 'Draft') },
      ]}
    />
  )
}
