import { useState } from 'react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { storageService } from '../services/storageService'

export default function Settings() {
  const [cleared, setCleared] = useState(false)

  const handleClearData = () => {
    if (confirm('Yakin ingin menghapus semua data? Tindakan ini tidak dapat dibatalkan.')) {
      storageService.clear()
      setCleared(true)
      // Reload page to reset state
      setTimeout(() => {
        window.location.reload()
      }, 1000)
    }
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <h1 className="text-xl md:text-2xl font-bold text-gray-900">Pengaturan</h1>

      <Card title="Tentang Aplikasi">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Nama Aplikasi</span>
            <span className="font-medium">ProjekFlow</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Versi</span>
            <span className="font-medium">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Penyimpanan</span>
            <span className="font-medium">LocalStorage</span>
          </div>
        </div>
      </Card>

      <Card title="Data">
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Semua data disimpan di browser Anda. Menghapus data browser akan menghapus semua data aplikasi.
          </p>
          
          {cleared ? (
            <div className="p-4 bg-green-50 text-green-700 rounded-lg">
              ✅ Data berhasil dihapus. Halaman akan dimuat ulang...
            </div>
          ) : (
            <Button variant="danger" onClick={handleClearData}>
              🗑️ Hapus Semua Data
            </Button>
          )}
        </div>
      </Card>

      <Card title="Bantuan">
        <div className="space-y-3 text-sm text-gray-600">
          <p>
            <strong>Jika terjadi error:</strong> Coba hapus semua data di atas, lalu refresh halaman.
          </p>
          <p>
            <strong>Backup data:</strong> Data disimpan di localStorage browser dengan prefix "projekflow_".
          </p>
        </div>
      </Card>
    </div>
  )
}
