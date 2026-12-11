import { useState } from 'react'
import { KATEGORILER } from '../yardimcilar'

// Yeni harcama ekleme formu
function HarcamaFormu({ onEkle }) {
  const [aciklama, setAciklama] = useState('')
  const [tutar, setTutar] = useState('')
  const [kategori, setKategori] = useState('Yemek')
  const [tarih, setTarih] = useState('')

  function gonder(e) {
    e.preventDefault() // sayfanın yenilenmesini engeller

    // Boş açıklama kabul edilmez
    if (aciklama.trim() === '') return

    onEkle({
      id: crypto.randomUUID(),
      aciklama: aciklama.trim(),
      tutar: Number(tutar),
      kategori,
      tarih,
    })

    setAciklama('')
    setTutar('')
  }

  const kutu = 'rounded-lg border border-slate-300 px-3 py-2'

  return (
    <form onSubmit={gonder} className="grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-2">
      <input
        className={kutu}
        placeholder="Açıklama (örn. Öğle yemeği)"
        value={aciklama}
        onChange={(e) => setAciklama(e.target.value)}
        required
      />
      <input
        className={kutu}
        type="number"
        min="0.01"
        step="0.01"
        placeholder="Tutar (₺)"
        value={tutar}
        onChange={(e) => setTutar(e.target.value)}
        required
      />
      <select className={kutu} value={kategori} onChange={(e) => setKategori(e.target.value)}>
        {Object.keys(KATEGORILER).map((ad) => (
          <option key={ad}>{ad}</option>
        ))}
      </select>
      <input
        className={kutu}
        type="date"
        value={tarih}
        onChange={(e) => setTarih(e.target.value)}
        required
      />
      <button className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 sm:col-span-2">
        Harcama ekle
      </button>
    </form>
  )
}

export default HarcamaFormu
