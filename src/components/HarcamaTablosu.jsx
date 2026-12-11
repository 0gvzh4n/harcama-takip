import { KATEGORILER, paraYaz } from '../yardimcilar'

// Eklenen harcamaları listeleyen tablo
function HarcamaTablosu({ harcamalar, onSil }) {
  if (harcamalar.length === 0) {
    return <p className="text-center text-slate-500">Henüz harcama eklenmedi.</p>
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="w-full text-left">
        <thead className="border-b border-slate-200 text-sm text-slate-500">
          <tr>
            <th className="p-3">Açıklama</th>
            <th className="p-3">Kategori</th>
            <th className="p-3">Tarih</th>
            <th className="p-3 text-right">Tutar</th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {harcamalar.map((h) => (
            <tr key={h.id} className="border-b border-slate-100">
              <td className="p-3">{h.aciklama}</td>
              <td className="p-3">
                <span className={`rounded-full px-2 py-1 text-sm ${KATEGORILER[h.kategori]}`}>
                  {h.kategori}
                </span>
              </td>
              {/* 2026-12-11 tarihini 11.12.2026 olarak gösterir */}
              <td className="p-3">{h.tarih.split('-').reverse().join('.')}</td>
              <td className="p-3 text-right">{paraYaz(h.tutar)}</td>
              <td className="p-3 text-right">
                <button className="text-red-600 hover:underline" onClick={() => onSil(h.id)}>
                  Sil
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default HarcamaTablosu
