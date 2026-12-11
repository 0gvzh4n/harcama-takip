// Kategoriler ve her birinin rozet rengi (Tailwind sınıfları)
export const KATEGORILER = {
  Yemek: 'bg-orange-100 text-orange-800',
  Ulaşım: 'bg-blue-100 text-blue-800',
  Fatura: 'bg-red-100 text-red-800',
  Eğlence: 'bg-purple-100 text-purple-800',
  Diğer: 'bg-slate-200 text-slate-800',
}

// 1250.5 sayısını "₺1.250,50" biçiminde yazar
export function paraYaz(tutar) {
  return tutar.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })
}
