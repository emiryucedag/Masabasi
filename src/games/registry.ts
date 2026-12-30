import type { ComponentType } from 'react'
import { AlgiGame } from './algi/AlgiGame'
import { Duello } from './duello/Duello'
import { Gizli } from './gizli/Gizli'
import { Uyum } from './uyum/Uyum'
import { Imposter } from './imposter/Imposter'
import { Saniye } from './saniye/Saniye'
import { Vampir } from './vampir/Vampir'
import { Yasak } from './yasak/Yasak'
import { Yatkin } from './yatkin/Yatkin'
import type { GameProps } from './types'

export type Game = {
  hash: string
  storageKey: string
  name: string
  blurb: string
  players: string
  rules: string[] // ana sayfadaki “i” kartı
  original?: boolean // kendi uydurduğumuz oyun: kartında YCDG damgası
  Screen: ComponentType<GameProps>
}

export const GAMES: Game[] = [
  {
    hash: '#/algi', storageKey: 'parti.algi.v1', name: 'Algı Operasyonu', players: '3+ kişi',
    blurb: 'Biri iddia eder, masa karar verir, biri cezayı yer.', Screen: AlgiGame, original: true,
    rules: [
      'Oyuncuları yaz; kategorili ya da kategorisiz modu ve oylama şeklini seç.',
      'Her turda telefon bir İddiacı ve bir Sanık seçer. Kategorili modda her tur farklı bir konu çıkar.',
      'İddiacı, Sanık hakkında sesli bir iddia söyler.',
      '“Çok kolay!” kuralı açıksa, fazla garanti bir iddiada bu düğmeye basın; İddiacı yeni bir iddia söyler.',
      'İkisi dışında herkes oy verir: el kaldırarak ya da telefonu gezdirip gizlice.',
      'Çoğunluk katılıyorsa cezayı Sanık, katılmıyorsa İddiacı yer. Eşitlikte ceza yok.',
      'Cezanın ne olacağına masa karar verir.',
    ],
  },
  {
    hash: '#/imposter', storageKey: 'parti.imposter.v1', name: 'Imposter', players: '3+ kişi',
    blurb: 'Birinin ünlüsü farklı, kendisi de bilmiyor.', Screen: Imposter,
    rules: [
      'Telefon elden ele gezer; herkes gizlice bir ünlü ismi yazar.',
      'Her turda yazılanlardan iki isim seçilir. Herkes aynı ismi görür, bir kişi (Imposter) diğerini.',
      'Imposter, Imposter olduğunu bilmez.',
      'Herkes sırayla telefonu alıp ismine bakar ve gizler.',
      'Telefon masaya konur; herkes sırayla ismiyle ilgili bir kelime söyler.',
      'Farklı isme sahip kişiyi bulunca “Imposter bulundu”ya basın: kim olduğu ve iki isim açılır.',
      '“Yeni tur” ile aynı listeden yeni isimler gelir.',
    ],
  },
  {
    hash: '#/yatkin', storageKey: 'parti.yatkin.v1', name: 'Kim Daha Yatkın?', players: '3+ kişi',
    blurb: 'Soru gelir, masa birini gösterir.', Screen: Yatkin,
    rules: [
      'Ekrana “Kim en önce milyoner olur?” gibi bir soru gelir.',
      'Üç deyince herkes birini parmağıyla gösterir.',
      'En çok gösterilen kişiye dokunun. Cezaya ya da ödüle masa karar verir.',
      'Eşitlik olursa ya da soruyu beğenmezseniz “Bu soruyu geç”e basın.',
      '+18 sorular kurulumda açılabilir; kapalı gelir.',
    ],
  },
  {
    hash: '#/yasak', storageKey: 'parti.yasak.v1', name: 'Yasak Kelime', players: '4+ kişi',
    blurb: 'İki takım; yasaklı sözleri kullanmadan anlat.', Screen: Yasak,
    rules: [
      'En az 2’şer kişilik iki takım kurun. Takım değiştirmek için isme dokunun ya da karıştırın.',
      'Sırası gelen takımdan bir kişi anlatır; rakip takımdan biri de ekranı görür.',
      '60 saniye boyunca kelimeyi, altındaki beş yasak sözü ve kelimenin kendisini kullanmadan anlat.',
      'Bilinen her kelime +1. Yasak söz çıkarsa rakip “Yasak!”a basar: −1.',
      'Her turda 3 pas hakkı var.',
      'Süre bitince sıra öteki takıma geçer. 30 puana ilk ulaşan kazanır.',
    ],
  },
  {
    hash: '#/vampir', storageKey: 'parti.vampir.v1', name: 'Vampir Köylü', players: '5+ kişi',
    blurb: 'Anlatıcı telefon; kimse oyun dışında kalmaz.', Screen: Vampir,
    rules: [
      '5–6 kişide 1, 7–10 kişide 2, daha kalabalıkta 3 vampir olur. Bir doktor, bir kâhin, kalanlar köylü.',
      'Gece telefon yaşayan herkese sırayla verilir. Herkes rolünü görür ve bir seçim yapar.',
      'Vampir kurban seçer, doktor birini (kendisi de olur) korur, kâhin birinin vampir olup olmadığını öğrenir. Köylü belli olmasın diye seçim yapar.',
      'Sabah öleni telefon açıklar; doktor kurbanı koruduysa kimse ölmez.',
      'Gündüz tartışın, el kaldırıp birini eleyin ya da kimseyi elemeyin.',
      'Ölen ve elenenin rolü açıklanır.',
      'Vampirler bitince köylüler, vampirler diğerlerine sayıca yetişince vampirler kazanır.',
    ],
  },
  {
    hash: '#/saniye', storageKey: 'parti.saniye.v1', name: '10 Saniye', players: '2+ kişi',
    blurb: 'Kategoriden bir şey söyle, süre dolmadan telefonu ver.', Screen: Saniye,
    rules: [
      '“Başlat”a basınca bir kategori çıkar ve 10’dan geri sayım başlar.',
      'Kategoriden daha önce söylenmemiş bir şey söyle.',
      'Büyük “Geç” düğmesine bas ve telefonu sıradakine ver; süre yeniden 10 olur.',
      'Süre dolduğunda telefon kimin elindeyse o yanar.',
      '“Yeni kategori” ile devam edin. İsim girmek gerekmez.',
    ],
  },
  {
    hash: '#/duello', storageKey: 'parti.duello.v1', name: 'Kategori Düellosu', players: '2 kişi',
    blurb: 'Telefon aranızda: söyle, kendi yarına bas, saat karşıya geçsin.', Screen: Duello,
    rules: [
      'Telefonu masaya, ikinizin arasına koyun. Üst yarı Yeşil’in, alt yarı Kırmızı’nın.',
      '“Başlat”a basınca kategori çıkar. Hazır olunca “Süreyi başlat”a basın; ikinizin de 30 saniyesi var.',
      'Yalnızca sırası gelenin saati işler. Kategoriden söylenmemiş bir şey söyleyip kendi yarına bas.',
      'Saat karşıya geçer. Süresi ilk biten kaybeder.',
      'Yeni turda kaybeden başlar. Skor, oyunu bitirene kadar tutulur.',
    ],
  },
  {
    hash: '#/uyum', storageKey: 'parti.uyum.v1', name: 'Ne Kadar Uyumluyuz?', players: '2 kişi',
    blurb: 'Aynı sorulara ayrı ayrı cevap verin: deniz mi, dağ mı?', Screen: Uyum,
    rules: [
      'İki kişi oynar. Önce 1. oyuncu 30 “şu mu bu mu” sorusunu cevaplar; diğeri bakmasın.',
      'Sonra telefon 2. oyuncuya geçer ve aynı soruları aynı sırayla cevaplar.',
      'Doğru cevap yok; ilk aklınıza geleni seçin.',
      'İkiniz de bitirince yüzde kaç uyumlu olduğunuz çıkar.',
      '“Kim ne dedi?” ile soru soru karşılaştırabilirsiniz.',
    ],
  },
  {
    hash: '#/gizli', storageKey: 'parti.gizli.v1', name: 'Gizli Kelimeler', players: '2 kişi',
    blurb: 'Tek kelimelik ipuçlarıyla birlikte 15 gizli kelimeyi bulun.', Screen: Gizli,
    rules: [
      'İki kişi aynı takımdır: 25 kelimenin içindeki 15 yeşili 9 turda birlikte bulmaya çalışırsınız.',
      'Sırası gelen, yalnızca kendisinin gördüğü anahtara bakar: 9 yeşil, 3 siyah, 13 boş kart.',
      'Tek kelime ve bir sayı söyler (“Meyve, 3”), anahtarı gizleyip telefonu verir.',
      'Arkadaşı kartı seçip açar. Yeşilse devam edebilir; boşsa tur biter; siyahsa ikiniz de kaybedersiniz.',
      'Tahtadaki bir kelimeyi ipucu olarak söyleyemezsin; kaş göz yapmak da yok.',
      'İki anahtar farklıdır: sende boş olan arkadaşında yeşil olabilir.',
    ],
  },
]
