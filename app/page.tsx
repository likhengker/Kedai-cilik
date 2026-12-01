import { Shield, Zap } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen p-6">
      {/* Navbar Sederhana */}
      <nav className="flex justify-between items-center bg-cyberCard p-4 rounded-xl border border-gray-800 shadow-lg">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyberBlue to-cyberRed">
          Kedai Cilik
        </h1>
        <button className="bg-cyberBlue hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
          Login / Daftar
        </button>
      </nav>

      {/* Banner Placeholder */}
      <div className="mt-6 w-full h-48 bg-cyberCard rounded-xl border border-gray-800 flex items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyberBlue/20 to-cyberRed/20"></div>
        <p className="text-cyberMuted z-10 flex items-center gap-2">
          <Zap size={20} /> Banner Landscape (Diatur di Admin)
        </p>
      </div>

      {/* Kategori (Genre) */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Shield className="text-cyberBlue" /> Pilih Genre
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['FREE FIRE', 'ROBLOX', 'MOBILE LEGEND', 'PUBG', 'STEAM', 'DANA', 'GOPAY', 'TF'].map((genre) => (
            <div key={genre} className="bg-cyberCard p-4 rounded-xl border border-gray-800 hover:border-cyberBlue cursor-pointer transition text-center font-medium shadow-md hover:shadow-cyberBlue/20">
              {genre}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
