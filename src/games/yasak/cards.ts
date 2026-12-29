const RAW = `
Elma: Meyve, Ağaç, Kırmızı, Pamuk Prenses, Yeşil
Muz: Sarı, Maymun, Kabuk, Meyve, Kaymak
Karpuz: Yaz, Kırmızı, Çekirdek, Dilim, Peynir
Çilek: Kırmızı, Reçel, Meyve, Pasta, Bahar
Limon: Ekşi, Sarı, Salata, Sıkmak, Limonata
Domates: Salça, Kırmızı, Salata, Menemen, Sebze
Patates: Kızartma, Püre, Toprak, Cips, Haşlamak
Soğan: Ağlamak, Cücük, Doğramak, Koku, Zar
Sarımsak: Koku, Diş, Vampir, Cacık, Yoğurt
Patlıcan: Mor, Musakka, Kızartma, Karnıyarık, Sebze
Ekmek: Fırın, Un, Dilim, Bayat, Kahvaltı
Peynir: Süt, Beyaz, Kaşar, Fare, Kahvaltı
Yumurta: Tavuk, Sarı, Haşlamak, Kahvaltı, Omlet
Bal: Arı, Tatlı, Petek, Kaymak, Kovan
Çay: Demlik, Bardak, Sıcak, Rize, Şeker
Kahve: Fincan, Türk, Köpük, Fal, Kafein
Ayran: Yoğurt, Köpük, Kebap, Tuz, Süt
Limonata: Limon, Soğuk, Yaz, İçecek, Şeker
Çorba: Kaşık, Sıcak, Mercimek, Kâse, Hasta
Pilav: Pirinç, Tereyağı, Nohut, Tane, Tencere
Makarna: Haşlamak, İtalya, Sos, Çatal, Spagetti
Pizza: İtalya, Dilim, Hamur, Sucuk, Fırın
Lahmacun: Kıyma, İnce, Limon, Maydanoz, Antep
Döner: Et, Dönmek, Ekmek, Usta, Tavuk
Mantı: Kayseri, Yoğurt, Hamur, Kaşık, Kıyma
Baklava: Antep, Fıstık, Tatlı, Yufka, Şerbet
Dondurma: Soğuk, Külah, Yaz, Maraş, Erimek
Çikolata: Kakao, Tatlı, Kahverengi, Bitter, Hediye
Pasta: Doğum günü, Mum, Krema, Dilim, Tatlı
Simit: Susam, Yuvarlak, Fırın, Vapur, Sabah
Menemen: Yumurta, Domates, Soğan, Tava, Biber
Sucuk: Kangal, Kahvaltı, Baharat, Yumurta, Mangal
Mangal: Kömür, Piknik, Et, Duman, Pazar
Cips: Patates, Paket, Çıtır, Film, Atıştırmalık
Sakız: Çiğnemek, Balon, Ağız, Yapışmak, Nane
Turşu: Salamura, Ekşi, Kavanoz, Salatalık, Lahana
Reçel: Kavanoz, Tatlı, Meyve, Kahvaltı, Şeker
Zeytin: Yağ, Siyah, Ağaç, Çekirdek, Kahvaltı
Ceviz: Kabuk, Beyin, Sincap, Ağaç, Kırmak
Fındık: Karadeniz, Giresun, Kabuk, Ezme, Sincap
Kedi: Miyav, Köpek, Tüy, Mama, Fare
Köpek: Havlamak, Sadık, Kemik, Tasma, Kedi
Aslan: Orman, Kral, Yele, Kükremek, Vahşi
Fil: Hortum, Büyük, Hindistan, Diş, Gri
Zürafa: Uzun, Boyun, Afrika, Benek, Yaprak
Maymun: Muz, Ağaç, Taklit, Goril, Orman
Yılan: Sürünmek, Zehir, Tıslamak, Deri, Uzun
Timsah: Gözyaşı, Diş, Yeşil, Nil, Sürüngen
Penguen: Kutup, Buz, Siyah, Beyaz, Yürümek
Deve: Çöl, Hörgüç, Kervan, Susuz, Cüce
Kaplumbağa: Kabuk, Yavaş, Tavşan, Deniz, Yaşlı
Tavşan: Havuç, Kulak, Zıplamak, Hızlı, Kaplumbağa
At: Koşmak, Jokey, Nal, Yarış, Kişnemek
Eşek: Anırmak, İnat, Semer, Kulak, Binek
İnek: Süt, Möö, Çiftlik, Dana, Otlamak
Koyun: Kuzu, Yün, Sürü, Çoban, Uyku
Tavuk: Yumurta, Horoz, Civciv, Gıdaklamak, Kümes
Horoz: Sabah, Ötmek, İbik, Tavuk, Uyandırmak
Arı: Bal, Kovan, Sokmak, Vızıldamak, Petek
Karınca: Küçük, Yuva, Çalışkan, Ağustos böceği, Sürü
Örümcek: Ağ, Sekiz, Bacak, Adam, Korku
Sivrisinek: Isırmak, Yaz, Vızıltı, Kan, Kaşınmak
Kelebek: Kanat, Tırtıl, Renkli, Koza, Uçmak
Balina: Büyük, Okyanus, Memeli, Su, Mavi
Köpekbalığı: Yüzgeç, Diş, Deniz, Jaws, Saldırmak
Yunus: Akıllı, Deniz, Gösteri, Zıplamak, Memeli
Ahtapot: Kol, Sekiz, Deniz, Mürekkep, Vantuz
Baykuş: Gece, Kuş, Bilge, Uğursuz, Ötmek
Papağan: Konuşmak, Renkli, Kafes, Tekrar, Kuş
Kurt: Ulumak, Sürü, Dolunay, Kırmızı başlıklı kız, Orman
Doktor: Hastane, Hasta, Muayene, Reçete, Önlük
Hemşire: İğne, Hastane, Doktor, Serum, Sağlık
Öğretmen: Okul, Ders, Öğrenci, Tahta, Sınıf
Polis: Karakol, Suç, Siren, Üniforma, Hırsız
İtfaiyeci: Yangın, Hortum, Su, Merdiven, Kurtarmak
Aşçı: Mutfak, Yemek, Şef, Önlük, Lokanta
Garson: Restoran, Tepsi, Bahşiş, Servis, Sipariş
Berber: Saç, Tıraş, Makas, Sakal, Kuaför
Terzi: Dikiş, İğne, Kumaş, Elbise, Makine
Fırıncı: Ekmek, Un, Hamur, Sabah, Pide
Kasap: Et, Bıçak, Kıyma, Kurban, Kemik
Manav: Meyve, Sebze, Tezgâh, Dükkân, Pazar
Çiftçi: Tarla, Traktör, Köy, Ekin, Hasat
Balıkçı: Olta, Deniz, Ağ, Tekne, Tutmak
Pilot: Uçak, Kabin, Uçmak, Kaptan, Havaalanı
Şoför: Araba, Direksiyon, Sürmek, Ehliyet, Otobüs
Mühendis: Proje, Üniversite, İnşaat, Hesap, Makine
Mimar: Bina, Çizim, Proje, Ev, Sinan
Avukat: Mahkeme, Dava, Hukuk, Savunmak, Cübbe
Hâkim: Mahkeme, Karar, Tokmak, Adalet, Ceza
Gazeteci: Haber, Röportaj, Muhabir, Basın, Yazmak
Ressam: Tablo, Fırça, Boya, Çizmek, Sergi
Şarkıcı: Müzik, Sahne, Ses, Konser, Mikrofon
Oyuncu: Film, Dizi, Rol, Sahne, Tiyatro
Yazar: Kitap, Roman, Kalem, Yayın, Okur
Fotoğrafçı: Makine, Çekmek, Poz, Objektif, Düğün
Astronot: Uzay, Roket, Ay, NASA, Yerçekimi
Dedektif: Suç, İz, Büyüteç, Sherlock, Araştırmak
Sihirbaz: Numara, Şapka, Tavşan, İskambil, Büyü
Korsan: Gemi, Hazine, Papağan, Göz bandı, Deniz
Buzdolabı: Soğuk, Mutfak, Yiyecek, Buz, Kapak
Fırın: Pişirmek, Sıcak, Kek, Ekmek, Mutfak
Tencere: Kapak, Yemek, Ocak, Kaynatmak, Mutfak
Tava: Kızartmak, Sap, Yağ, Yumurta, Krep
Çatal: Kaşık, Bıçak, Yemek, Batırmak, Sofra
Bardak: Su, Cam, İçmek, Çay, Kırmak
Masa: Sandalye, Yemek, Ayak, Örtü, Üstü
Sandalye: Oturmak, Masa, Ayak, Koltuk, Arkalık
Koltuk: Oturmak, Salon, Rahat, Kanepe, Yastık
Yatak: Uyku, Yorgan, Yastık, Oda, Gece
Yastık: Baş, Uyku, Yumuşak, Kılıf, Savaş
Yorgan: Örtmek, Kış, Yatak, Sıcak, Döşek
Halı: Yer, Sermek, Uçan, Süpürmek, Dokuma
Perde: Pencere, Güneş, Çekmek, Tül, Tiyatro
Ayna: Yansıma, Bakmak, Cam, Yedi yıl, Yüz
Saat: Zaman, Kol, Dakika, Akrep, Yelkovan
Lamba: Işık, Ampul, Aydınlatmak, Karanlık, Alaaddin
Anahtar: Kapı, Kilit, Açmak, Anahtarlık, Çilingir
Şemsiye: Yağmur, Islanmak, Açmak, Güneş, Sap
Havlu: Banyo, Kurulanmak, Plaj, Yüz, Yumuşak
Sabun: Köpük, Yıkamak, El, Temizlik, Kaymak
Diş fırçası: Macun, Ağız, Sabah, Temizlemek, Dişçi
Tarak: Saç, Taramak, Diş, Kel, Fırça
Makas: Kesmek, Kâğıt, Berber, İki, Taş
Süpürge: Toz, Temizlik, Cadı, Elektrikli, Yer
Ütü: Buhar, Kırışık, Sıcak, Gömlek, Masa
Çamaşır makinesi: Yıkamak, Deterjan, Kirli, Dönmek, Çorap
Televizyon: Kumanda, Ekran, Kanal, Dizi, İzlemek
Kumanda: Televizyon, Tuş, Pil, Kanal, Kaybolmak
Telefon: Aramak, Cep, Konuşmak, Ekran, Mesaj
Bilgisayar: Klavye, Ekran, Fare, İnternet, Laptop
Klavye: Tuş, Yazmak, Bilgisayar, Harf, Parmak
Kulaklık: Müzik, Kulak, Kablo, Dinlemek, Ses
Şarj aleti: Pil, Priz, Kablo, Telefon, Bitmek
Priz: Elektrik, Fiş, Duvar, Takmak, Çarpmak
Mum: Işık, Ateş, Doğum günü, Erimek, Fitil
Çakmak: Ateş, Yakmak, Sigara, Gaz, Kibrit
Kalem: Yazmak, Kâğıt, Silgi, Mürekkep, Kurşun
Silgi: Kalem, Silmek, Yanlış, Okul, Kauçuk
Defter: Yazmak, Yaprak, Okul, Çizgili, Not
Kitap: Okumak, Sayfa, Yazar, Kütüphane, Roman
Çanta: Omuz, Taşımak, Okul, Fermuar, Kadın
Cüzdan: Para, Kart, Cep, Kimlik, Deri
Gözlük: Görmek, Cam, Çerçeve, Güneş, Numara
Terlik: Ayak, Ev, Anne, Banyo, Atmak
Merdiven: Basamak, Çıkmak, İnmek, Apartman, Yürüyen
Asansör: Kat, Düğme, Apartman, Çıkmak, Merdiven
Balkon: Ev, Çay, Korkuluk, Dışarı, Çamaşır
Çöp kutusu: Atmak, Poşet, Koku, Kirli, Geri dönüşüm
Battaniye: Örtünmek, Koltuk, Kış, Yumuşak, Üşümek
Okul: Öğrenci, Öğretmen, Ders, Sınıf, Zil
Hastane: Doktor, Hasta, Ambulans, Acil, Muayene
Havaalanı: Uçak, Bavul, Pasaport, Bilet, Kalkış
Otogar: Otobüs, Bilet, Yolculuk, Peron, Muavin
Market: Alışveriş, Kasa, Reyon, Poşet, Bakkal
Pazar: Tezgâh, Sebze, Haftalık, Bağırmak, Pazarlık
Kütüphane: Kitap, Sessiz, Okumak, Raf, Ödünç
Müze: Eser, Tarih, Sergi, Bilet, Eski
Sinema: Film, Perde, Mısır, Bilet, Salon
Tiyatro: Sahne, Oyun, Perde, Alkış, Aktör
Stadyum: Maç, Taraftar, Futbol, Tribün, Saha
Plaj: Deniz, Kum, Güneş, Şezlong, Mayo
Havuz: Yüzmek, Klor, Su, Atlamak, Mayo
Hamam: Kese, Buhar, Yıkanmak, Göbek taşı, Tellak
Kuaför: Saç, Boya, Fön, Kesmek, Berber
Eczane: İlaç, Reçete, Nöbetçi, Yeşil, Hasta
Banka: Para, Kredi, Hesap, Kart, Sıra
Postane: Mektup, Kargo, Pul, Göndermek, Zarf
Hapishane: Suç, Parmaklık, Mahkûm, Ceza, Kaçmak
Mahkeme: Hâkim, Dava, Avukat, Adalet, Karar
Lunapark: Dönme dolap, Atlıkarınca, Eğlence, Bilet, Çarpışan araba
Hayvanat bahçesi: Kafes, Aslan, Gezmek, Hayvan, Bilet
Piknik: Mangal, Yeşillik, Sepet, Örtü, Orman
Kamp: Çadır, Ateş, Orman, Uyku tulumu, Doğa
Düğün: Gelin, Damat, Halay, Nikâh, Takı
Cami: Namaz, Minare, Ezan, İmam, Kubbe
Köprü: Nehir, Boğaz, Geçmek, Galata, Altı
Kale: Sur, Kral, Futbol, Kule, Savunma
Otel: Oda, Tatil, Resepsiyon, Yıldız, Konaklamak
Çarşı: Alışveriş, Dükkân, Merkez, Kapalı, Esnaf
Güneş: Sıcak, Sarı, Yaz, Gökyüzü, Işık
Ay: Gece, Dolunay, Gökyüzü, Hilal, Astronot
Yıldız: Gece, Gökyüzü, Parlamak, Kaymak, Dilek
Bulut: Gökyüzü, Yağmur, Beyaz, Pamuk, Hava
Yağmur: Islanmak, Şemsiye, Bulut, Damla, Yağmak
Kar: Beyaz, Kış, Soğuk, Kardan adam, Yağmak
Rüzgâr: Esmek, Fırtına, Uçurtma, Hava, Serin
Şimşek: Gök gürültüsü, Çakmak, Yıldırım, Işık, Fırtına
Gökkuşağı: Renk, Yağmur, Yedi, Güneş, Gökyüzü
Deprem: Sallanmak, Fay, Yıkılmak, Richter, Çanta
Volkan: Lav, Patlamak, Dağ, Kül, Ateş
Deniz: Mavi, Yüzmek, Tuzlu, Dalga, Balık
Göl: Su, Van, Durgun, Kayık, Nehir
Nehir: Akmak, Su, Köprü, Irmak, Nil
Şelale: Su, Dökülmek, Yüksek, Manavgat, Akmak
Dağ: Tepe, Yüksek, Tırmanmak, Zirve, Everest
Orman: Ağaç, Yeşil, Hayvan, Kaybolmak, Yangın
Çöl: Kum, Sıcak, Deve, Susuz, Vaha
Ada: Deniz, Su, Tatil, Issız, Kıbrıs
Mağara: Karanlık, Yarasa, Taş devri, Oyuk, Dağ
Ağaç: Dal, Yaprak, Orman, Gövde, Kök
Çiçek: Gül, Koklamak, Vazo, Yaprak, Bahar
Papatya: Beyaz, Sarı, Fal, Seviyor, Çiçek
Gül: Diken, Kırmızı, Sevgili, Koku, Çiçek
Kaktüs: Diken, Çöl, Su, Saksı, Batmak
Mantar: Orman, Zehirli, Şapka, Yağmur, Pizza
İlkbahar: Çiçek, Mevsim, Mart, Yeşil, Nevruz
Sonbahar: Yaprak, Mevsim, Sarı, Eylül, Dökülmek
Kış: Soğuk, Kar, Mevsim, Palto, Aralık
Yaz: Sıcak, Tatil, Deniz, Mevsim, Güneş
Araba: Tekerlek, Direksiyon, Sürmek, Benzin, Yol
Otobüs: Durak, Şoför, Yolcu, Bilet, Kart
Metro: Yer altı, Tren, Durak, İstasyon, Hızlı
Tren: Ray, Gar, Vagon, Lokomotif, İstasyon
Uçak: Uçmak, Kanat, Pilot, Gökyüzü, Havaalanı
Helikopter: Pervane, Uçmak, Kurtarma, Dönmek, Pist
Gemi: Deniz, Kaptan, Liman, Titanik, Yolcu
Vapur: İstanbul, Deniz, Martı, Simit, Boğaz
Bisiklet: Pedal, Tekerlek, Zincir, Sürmek, Gidon
Motosiklet: Kask, Tekerlek, Gaz, Kurye, Hız
Trafik lambası: Kırmızı, Yeşil, Sarı, Durmak, Yol
Asfalt: Yol, Siyah, Dökmek, Kaldırım, Sıcak
Benzin: İstasyon, Araba, Pompa, Yakıt, Zam
Roket: Uzay, Fırlatmak, Ay, Astronot, Hız
Robot: Makine, Metal, Yapay zekâ, Programlamak, İnsan
İnternet: Wifi, Bağlanmak, Site, Modem, Google
Şifre: Gizli, Giriş, Unutmak, Parola, Hesap
Selfie: Fotoğraf, Kamera, Kendin, Telefon, Poz
Video oyunu: Konsol, Oynamak, Seviye, Kumanda, Bilgisayar
Drone: Uçmak, Kamera, Kumanda, Havadan, Pervane
Futbol: Top, Gol, Maç, Hakem, Kale
Basketbol: Pota, Top, Smaç, Uzun boylu, Üçlük
Voleybol: File, Top, Manşet, Smaç, Sultanlar
Tenis: Raket, Kort, Top, File, Wimbledon
Yüzme: Havuz, Su, Kulaç, Deniz, Mayo
Güreş: Minder, Yağlı, Pehlivan, Kırkpınar, Tuş
Boks: Eldiven, Yumruk, Ring, Nakavt, Maç
Kayak: Kar, Dağ, Uludağ, Baton, Kaymak
Satranç: Şah, Mat, Piyon, Vezir, Tahta
Tavla: Zar, Pul, Kahvehane, Düşeş, Oyun
Okey: Taş, Dört kişi, Kahve, Istaka, Çifte
Saklambaç: Saklanmak, Ebe, Sobe, Saymak, Çocuk
Körebe: Gözbağı, Yakalamak, Çocuk, Oyun, Ebe
Uçurtma: Rüzgâr, İp, Uçurmak, Gökyüzü, Kuyruk
Salıncak: Park, Sallanmak, İp, Çocuk, İtmek
Kaydırak: Park, Kaymak, Çocuk, Merdiven, Su
Halay: Düğün, Mendil, El ele, Davul, Oyun
Davul: Zurna, Tokmak, Ramazan, Vurmak, Gürültü
Gitar: Tel, Çalmak, Pena, Akor, Müzik
Piyano: Tuş, Çalmak, Kuyruklu, Siyah beyaz, Müzik
Saz: Bağlama, Tel, Türkü, Âşık, Mızrap
Konser: Sahne, Şarkıcı, Bilet, Müzik, Kalabalık
Karaoke: Şarkı, Mikrofon, Sözler, Ekran, Söylemek
Bulmaca: Çözmek, Kare, Gazete, Soru, Harf
Yapboz: Parça, Birleştirmek, Resim, Bin, Puzzle
Balon: Şişirmek, Patlamak, Uçmak, Doğum günü, Helyum
Tombala: Yılbaşı, Kart, Çinko, Numara, Torba
Havai fişek: Patlamak, Yılbaşı, Gökyüzü, Renkli, Kutlama
Noel Baba: Hediye, Yılbaşı, Geyik, Kırmızı, Sakal
Kardan adam: Kar, Havuç, Kış, Atkı, Erimek
Gömlek: Düğme, Yaka, Ütü, Giymek, Kravat
Pantolon: Bacak, Kot, Giymek, Kemer, Cep
Etek: Kadın, Bacak, Mini, Giymek, İskoç
Çorap: Ayak, Tek, Kaybolmak, Ayakkabı, Yün
Ayakkabı: Ayak, Bağcık, Giymek, Topuk, Numara
Şapka: Baş, Güneş, Takmak, Kep, Sihirbaz
Atkı: Boyun, Kış, Örmek, Soğuk, Taraftar
Eldiven: El, Parmak, Soğuk, Kış, Kaleci
Kravat: Boyun, Takım elbise, Bağlamak, Gömlek, Damat
Gelinlik: Beyaz, Düğün, Gelin, Duvak, Elbise
Bıyık: Dudak, Erkek, Sakal, Kesmek, Pos
Saç: Baş, Taramak, Kel, Kuaför, Uzun
Diş: Ağız, Fırçalamak, Dişçi, Çürük, Isırmak
Burun: Koklamak, Nefes, Yüz, Hapşırmak, Estetik
Kulak: Duymak, Küpe, İşitmek, Baş, Fısıldamak
Kalp: Aşk, Atmak, Kan, Organ, Kırmak
Rüya: Uyku, Görmek, Gece, Kâbus, Yorum
Uyku: Yatak, Gece, Rüya, Horlamak, Esnemek
Horlamak: Uyku, Gürültü, Burun, Gece, Ses
Hapşırmak: Nezle, Burun, Çok yaşa, Alerji, Mendil
Hıçkırık: Nefes, Su içmek, Korkutmak, Boğaz, Ses
Kahkaha: Gülmek, Komik, Ses, Fıkra, Gıdıklamak
Gözyaşı: Ağlamak, Damla, Üzülmek, Göz, Soğan
Aşk: Sevgi, Kalp, Sevgili, Romantik, Mecnun
Kıskançlık: Sevgili, Kıskanmak, Haset, Trip, Kavga
Dedikodu: Arkadan konuşmak, Sır, Duymak, Komşu, Fısıltı
Sır: Saklamak, Söylememek, Gizli, Açıklamak, Güvenmek
Yalan: Doğru, Söylemek, Pinokyo, Kandırmak, Beyaz
Hediye: Paket, Doğum günü, Almak, Sürpriz, Vermek
Sürpriz: Beklenmedik, Parti, Hediye, Şaşırmak, Gizli
Tatil: Deniz, Otel, İzin, Dinlenmek, Yaz
Pazartesi: Hafta, İş, Gün, Sendrom, İlk
Maaş: Para, Ay, İş, Zam, Yatmak
Borç: Para, Ödemek, Almak, Kredi, Alacak
Piyango: Bilet, Talih, Yılbaşı, İkramiye, Kazanmak
Nazar: Boncuk, Göz, Mavi, Değmek, Maşallah
Fal: Kahve, Gelecek, Bakmak, Falcı, Burç
Burç: Yıldız, Koç, Astroloji, Yükselen, Doğum
Misafir: Ev, Gelmek, İkram, Konuk, Çay
Bayram: Şeker, El öpmek, Harçlık, Tatil, Kurban
`

export const CARDS = RAW.trim().split('\n').map(line => {
  const [word, banned] = line.split(': ')
  return { word, banned: banned.split(', ') }
})
