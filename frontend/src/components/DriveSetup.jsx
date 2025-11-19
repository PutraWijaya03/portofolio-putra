import { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function DriveSetup() {
  const [authUrl, setAuthUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const getAuthUrl = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/drive/auth-url`);
      setAuthUrl(response.data.url);
    } catch (error) {
      console.error('Error getting auth URL:', error);
      alert('Gagal mendapatkan URL autentikasi. Pastikan credentials sudah dikonfigurasi di backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
          Setup Google Drive Integration
        </h2>

        <div className="space-y-6">
          <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
              📋 Langkah-langkah Setup
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-blue-800 dark:text-blue-200">
              <li>Buka <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="underline font-medium">Google Cloud Console</a></li>
              <li>Buat project baru atau pilih project yang sudah ada</li>
              <li>Aktifkan Google Drive API di Library</li>
              <li>Buat OAuth 2.0 credentials (Web application)</li>
              <li>Tambahkan Authorized redirect URI: <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">http://localhost:5000/api/drive/callback</code></li>
              <li>Copy Client ID dan Client Secret</li>
              <li>Buat file <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">.env</code> di folder backend</li>
              <li>Isi dengan credentials yang sudah didapat (lihat contoh di bawah)</li>
            </ol>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
              📝 Contoh File .env
            </h3>
            <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`PORT=5000

GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:5000/api/drive/callback
GOOGLE_REFRESH_TOKEN=your_refresh_token_here`}
            </pre>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
              🔐 Dapatkan Refresh Token
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Setelah mengisi Client ID dan Client Secret di file .env, klik tombol di bawah untuk mendapatkan refresh token:
            </p>
            
            <button
              onClick={getAuthUrl}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              {loading ? 'Loading...' : 'Generate Auth URL'}
            </button>

            {authUrl && (
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg">
                <p className="text-green-800 dark:text-green-200 mb-2 font-medium">
                  ✅ URL Autentikasi berhasil dibuat!
                </p>
                <p className="text-green-700 dark:text-green-300 text-sm mb-3">
                  Klik link di bawah, login dengan akun Google, dan izinkan akses. Setelah itu, copy refresh_token yang muncul dan tambahkan ke file .env
                </p>
                <a
                  href={authUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Buka URL Autentikasi →
                </a>
              </div>
            )}
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-3">
              ⚠️ Catatan Penting
            </h3>
            <ul className="list-disc list-inside space-y-2 text-yellow-800 dark:text-yellow-200">
              <li>Pastikan backend server sudah berjalan sebelum melakukan autentikasi</li>
              <li>Refresh token hanya muncul sekali saat pertama kali autentikasi</li>
              <li>Simpan refresh token dengan aman di file .env</li>
              <li>Jangan commit file .env ke repository (tambahkan ke .gitignore)</li>
              <li>Restart backend server setelah mengubah file .env</li>
            </ul>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
              🚀 Testing Koneksi
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Setelah setup selesai, coba upload file di tab "Upload" untuk memastikan integrasi Google Drive berfungsi dengan baik.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DriveSetup;
