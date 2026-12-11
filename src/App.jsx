import { useEffect, useState } from 'react'
import HarcamaFormu from './components/HarcamaFormu'
import HarcamaTablosu from './components/HarcamaTablosu'
import { paraYaz } from './yardimcilar'

function App() {
  // İlk açılışta kayıtlı harcamaları LocalStorage'dan oku
  const [harcamalar, setHarcamalar] = useState(() => {
    const kayit = localStorage.getItem('harcamalar')
    return kayit ? JSON.parse(kayit) : []
  })

  // Liste her değiştiğinde LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('harcamalar', JSON.stringify(harcamalar))
  }, [harcamalar])

  function ekle(yeni) {
    setHarcamalar([yeni, ...harcamalar])
  }

  function sil(id) {
    setHarcamalar(harcamalar.filter((h) => h.id !== id))
  }

  // Tüm tutarların toplamı
  const toplam = harcamalar.reduce((ara, h) => ara + h.tutar, 0)

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900">
      <main className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold">Harcama Takip</h1>

        <div className="rounded-xl bg-emerald-700 p-5 text-white shadow">
          <p className="text-sm opacity-80">Toplam harcama</p>
          <p className="text-3xl font-bold">{paraYaz(toplam)}</p>
        </div>

        <HarcamaFormu onEkle={ekle} />
        <HarcamaTablosu harcamalar={harcamalar} onSil={sil} />
      </main>
    </div>
  )
}

export default App
