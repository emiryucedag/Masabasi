// Kısa (en çok 8 harf, kartlara sığsın) ve çağrışımı bol kelimeler.
export const WORDS: readonly string[] = `
Yüz Ay Kara Dil Gül Çay Yaz Bağ Kaz Diz Kır Saz At Ocak Pazar Kurt Yol Top Tel Kale
Pul Nar Bal Dal Yay Ağ Kök Yaprak Zar Kart Masa Anahtar Kilit Köprü Taş Su Ateş Hava Toprak Kum
Buz Kar Yağmur Bulut Güneş Yıldız Dünya Deniz Göl Nehir Ada Dağ Orman Çöl Mağara Volkan Liman Gemi Uçak Tren
Araba Bisiklet Roket Balon Kanat Motor Tekerlek Ray Durak Bilet Pasaport Harita Pusula Bavul Çadır Otel Saray Kule Fabrika Okul
Hastane Banka Müze Sinema Tiyatro Sahne Perde Ayna Pencere Kapı Duvar Çatı Balkon Halı Yastık Yatak Koltuk Lamba Mum Saat
Takvim Gazete Kitap Kalem Kağıt Defter Mektup Zarf Telefon Radyo Kamera Ekran Robot Pil Fener İğne İplik Düğme Cep Şapka
Gözlük Yüzük Taç Kemer Çorap Eldiven Maske Elbise Ayakkabı Kumaş Altın Gümüş Elmas İnci Para Hazine Kılıç Kalkan Ok Asker
Kral Prens Cadı Dev Cüce Melek Hayalet Korsan Doktor Pilot Aşçı Terzi Çiftçi Hakim Polis Casus Palyaço Büyücü Aslan Kaplan
Fil Zürafa Maymun Yılan Kartal Baykuş Horoz Tavuk Balık Köpek Kedi Fare İnek Koyun Arı Karınca Kelebek Örümcek Balina Ahtapot
Yengeç Tilki Ayı Deve Penguen Yumurta Süt Peynir Ekmek Pasta Şeker Tuz Biber Soğan Limon Elma Armut Çilek Karpuz Üzüm
Muz Kiraz Ceviz Fındık Mısır Pirinç Çorba Kahve Bardak Tabak Kaşık Çatal Bıçak Tava Fırın Gol Raket Satranç Tavla Piyano
Gitar Davul Flüt Nota Şarkı Dans Resim Heykel Bayrak Rüya Gölge Ses Işık Renk Kalp Beyin Göz Kulak Burun Diş
`.trim().split(/\s+/)
