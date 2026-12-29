export const CATEGORIES = [
  { id: 'cocukluk', name: 'Çocukluk' },
  { id: 'okul', name: 'Okul' },
  { id: 'is', name: 'İş ve para' },
  { id: 'ask', name: 'Aşk' },
  { id: 'yetiskin', name: '+18' },
  { id: 'telefon', name: 'Telefon ve sosyal medya' },
  { id: 'yemek', name: 'Yemek' },
  { id: 'tatil', name: 'Tatil ve yolculuk' },
  { id: 'utanc', name: 'Utanç verici anlar' },
  { id: 'parti', name: 'Parti ve gece hayatı' },
  { id: 'gelecek', name: 'Gelecekte yapacakları' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

export const categoryName = (id: CategoryId) => CATEGORIES.find(c => c.id === id)!.name
