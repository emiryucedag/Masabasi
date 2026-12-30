# Parti oyunları sitesi: ilk tasarım

## Amaç
Arkadaş buluşmalarında ve partilerde oynanacak oyunlar. Telefonda ve bilgisayarda çalışır.
İleride tek telefonla ve herkesin kendi telefonuyla oynanan oyunlar bir arada olacak.
En önemli kural: **sayfa yenilenince veri kaybolmaz.**

## Bu sürümde var / yok
- Var: ana sayfa, "Tek Telefon" bölümü, **Algı Operasyonu** oyunu.
- Yok: çok telefonlu oyunlar, oda kurma, üyelik. Ana sayfada "Çok Telefon: yakında" yazar.

## Algı Operasyonu

### Oyun başı
| Ayar | Seçenekler | Varsayılan |
|---|---|---|
| Oyuncular | İsim listesi, en az 3, aynı isim iki kez olmaz | boş |
| Mod | Kategorisiz / Kategorili | Kategorisiz |
| Kategoriler | Kategorili modda tek tek aç/kapat, en az 2 açık | yetişkin hariç hepsi |
| Oylama | El kaldırma / Gizli oy | El kaldırma |
| "Çok kolay!" kuralı | Açık / Kapalı | Açık |

Kategoriler: Çocukluk, Okul, İş ve para, Aşk, Yetişkin, Telefon ve sosyal medya, Yemek,
Tatil ve yolculuk, Utanç verici anlar, Parti ve gece hayatı, Gelecekte yapacakları.

### Bir tur
1. Rastgele **İddiacı** ve **Sanık** seçilir. Aynı ikili aynı rollerle üst üste gelmez
   (rolleri değişmiş hâli gelebilir).
2. Kategorili modda bir kategori gösterilir. Bir önceki turun kategorisi gelmez.
3. İddiacı iddiasını **sözlü** söyler. Uygulamaya bir şey yazılmaz.
4. "Çok kolay!" açıksa: çoğunluk böyle düşünüyorsa düğmeye basılır. Aynı İddiacı,
   aynı Sanık ve aynı kategoriyle **yeni bir iddia** söylenir.
5. Oylama. İddiacı ve Sanık oy vermez. Şekli bu ekranda değiştirilebilir.
   - El kaldırma: herkes aynı anda el kaldırır, sonuç tek dokunuşla girilir
     (Katılıyoruz / Katılmıyoruz / Berabere).
   - Gizli oy: telefon dolaşır. Her seçmen önce "Sıra sende, Ayşe" ekranını görür,
     sonra oyunu verir. Oy verilince ekran hemen gizlenir.
6. Sonuç: "Katılıyorum" fazlaysa cezayı Sanık, "Katılmıyorum" fazlaysa İddiacı yer.
   Beraberlikte kimse ceza almaz.
7. Sonraki tur.

Oyun içinden oyuncu eklenip çıkarılabilir ve oyun bitirilebilir (onay sorulur).
Cezanın ne olduğuna uygulama karışmaz.

## Yenilemeye dayanıklılık
Her adımda oyunun tamamı (ayarlar, oyuncular, tur, roller, kategori, verilen oylar)
tarayıcıya kaydedilir. Yenileyince aynı ekrana dönülür. Roller ve kategori yeniden çekilmez.
Gizli oyda yenilenirse "Sıra sende" ekranına dönülür, verilmiş oylar görünmez.
Kayıt cihazdadır: tarayıcı verisi silinirse veya gizli sekme kapatılırsa oyun gider.

## Nasıl yapılacağı
Düşünülen üç yol:
- **A. React + Vite ile tek sayfalık site (seçilen):** sade, sunucusuz, ücretsiz yayınlanır.
  Odalar eklenirken Supabase bağlanır.
- **B. Baştan Next.js + Supabase:** odalar için hazır olur ama şu an gereksiz karmaşıklık.
- **C. Düz HTML/JS:** en basit, ama oyun sayısı artınca dağılır.

Diğer kararlar:
- Oyun kuralları (seçim, sayım, kategori) arayüzden ayrı tutulur ve test edilir.
- Görsel tasarım `taste-skill` ve `ui-ux-pro-max-skill` ile, çalışma düzeni
  `andrej-karpathy-skills` ilkeleriyle yürütülür. Önce telefon ekranı tasarlanır.
- Proje klasörü: `~/Projects/parti-oyunlari`. Yayınlama ayrı bir adım, o zaman onayınız alınır.

## Sonraya kalanlar
Renk, font ve site adı (tasarım aşamasında örnek gösterilecek), yeni tek telefon oyunları,
oda kurmalı çok telefon modu.

## Onayda netleşenler
- Kategorili modda yetişkin dahil her kategori tek tek açılıp kapatılır (yetişkin başta kapalı).

## Görsel yön: "operasyon dosyası"
- Kâğıt zemin `#EDE6D6`, mürekkep `#17150F`, damga kırmızısı `#B92D1C`, onay yeşili `#23603D`.
- Başlıklar Big Shoulders Display (ağır, dar), metin IBM Plex Sans. Fontlar projeye gömülür.
- Roller dosya kartı gibi, sonuç büyük bir damga olarak görünür. Keskin köşeler, düz renk.
- Yasak: mor, degrade, buzlu cam, neon, emoji ikon, birbirinin aynısı kart ızgarası.
- `ui-ux-pro-max`: dokunma alanı en az 44px, kontrast 4.5:1, görünür odak, hareket azaltma ayarına uyum,
  375 / 768 / 1440 genişlikleri. Otomatik paleti (mor, 3D) kullanılmaz.
- `taste-skill` şirket siteleri için yazılmış; yalnızca genel kuralları uygulanır (mor yok,
  tek düğme ve köşe sistemi, eşit kenarlar, sade metin, her tıklanan öğe tepki verir).
