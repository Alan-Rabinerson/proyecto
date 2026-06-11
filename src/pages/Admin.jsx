const ADMIN_URL = import.meta.env.VITE_ADMIN_URL ?? 'http://localhost/admin/index.php'

export default function Admin() {
  return (
    <div className="main-content">
      <div className="iframe-container">
        <iframe src={ADMIN_URL} title="Panel de administración" allow="same-origin" />
      </div>
    </div>
  )
}