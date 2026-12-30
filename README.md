# Masabaşı

Arkadaşlarla toplandığında **tek telefonla** oynanan parti oyunları. Kurulum, hesap ya da sunucu yok; siteyi aç, isimleri yaz, telefonu masaya koy.

### ▶ [Hemen oyna](https://emiryucedag.github.io/Masabasi/)

<p>
  <img src="docs/ekran/ana-menu.png" width="240" alt="Ana menüde oyun listesi">
  <img src="docs/ekran/yasak-kelime.png" width="240" alt="Yasak Kelime kartı ve düğmeleri">
  <img src="docs/ekran/yilbasi.png" width="240" alt="Ana menünün yılbaşı teması">
</p>

## Oyunlar

| Oyun | Kişi | Nasıl bir şey |
|---|---|---|
| **Algı Operasyonu** `YCDG` | 3+ | Biri iddia eder, masa karar verir, biri cezayı yer. Bu sitenin kendi oyunu. |
| **Imposter** | 3+ | Herkes aynı ünlüyü görür, biri farklısını; o kişi de bunu bilmez. |
| **Kim Daha Yatkın?** | 3+ | Soru gelir, herkes aynı anda birini gösterir. |
| **Yasak Kelime** | 4+ | İki takım, 60 saniye, 300 kart: yasaklı sözleri kullanmadan anlat. |
| **Vampir Köylü** | 5+ | Anlatıcı telefonun kendisi; kimse oyun dışında kalmaz. |
| **10 Saniye** | 2+ | 30 kategoriden biri gelir, süre dolmadan bir şey söyleyip telefonu ver. |
| **Kategori Düellosu** | 2 | Telefon aranızda; kategoriden bir şey söyleyip kendi yarına bas, 30 saniyen biterse kaybedersin. |
| **Ne Kadar Uyumluyuz?** | 2 | İkiniz de 30 “şu mu bu mu” sorusunu ayrı ayrı cevaplarsınız; sonda uyum yüzdeniz çıkar. |
| **Gizli Kelimeler** | 2 | 25 kelime, iki farklı gizli anahtar; tek kelimelik ipuçlarıyla 15 hedefi birlikte bulursunuz. |

Her oyunun ayrıntılı anlatımı ana menüdeki **i** düğmesinde.

## Özellikler

- Sayfa yenilense de oyun kaldığı yerden devam eder; isimler ve oyun durumu yalnızca senin tarayıcında saklanır.
- Oyuncu listesi bütün oyunlarda ortak.
- Telefon, tablet ve bilgisayarda çalışır.
- Yılbaşı teması açık gelir, sağ üstteki anahtarla kapatılabilir.

## Uygulama gibi kullanmak (iPhone ve iPad)

1. Siteyi **Safari**'de aç.
2. **Paylaş → Ana Ekrana Ekle → Ekle**.

Ana ekrandaki simgeden açınca adres çubuğu olmadan tam ekran çalışır. Açılması için internet gerekir ve Safari'den ayrı bir hafıza kullanır.

## Geliştirme

Vite, React ve TypeScript; testler Vitest ile.

```bash
npm ci
npm run dev    # http://localhost:5173
npm test
npm run build
```

`main` dalına gönderilen her değişiklik GitHub Actions ile test edilip GitHub Pages'e yayınlanır.

Her oyun `src/games/<oyun>/` altında kendi kuralları (`logic.ts`), testleri ve ekranıyla durur. Yeni bir oyun eklemek için klasörünü açıp `src/games/registry.ts` listesine yazmak yeterli. Algı Operasyonu'nun kuralları `src/game/`, ekranları `src/screens/` altında.
