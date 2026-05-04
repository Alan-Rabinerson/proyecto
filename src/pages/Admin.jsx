const ADMIN_URL = import.meta.env.VITE_ADMIN_URL ?? 'http://localhost/admin/index.php'

export default function Admin() {
  return (
    <div className="main-content" >
      <iframe
        src={ADMIN_URL}
        title="Panel de administración"
        style={{ flex: 1, border: 'none', width: '100%' }}
        allow="same-origin"
      />
    </div>
  )
}
