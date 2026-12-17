# Zaman Yolu: Claude için proje notları

9. sınıf tarih dersi için soru kartı oyunu (TÜBİTAK 2204-A projesi). İki sürümü var:

- **Sanal:** https://yefekara.github.io/zaman-yolu/ (GitHub Pages, `main` dalından yayınlanır. `main`'e giden her şey birkaç dakikada yayına girer.)
- **Basılı:** Kart, tahta, piyon. Kartlar aynı soru bankasından üretilir.

Kullanıcıyla Türkçe ve sade konuş. Kullanıcı yazılımcı değil, teknik terimleri açıkla.

## Dosyalar

Saf HTML/CSS/JS, derleme adımı yok.

| Dosya | Görevi |
|---|---|
| `sorular.js` | Tek soru bankası (120 soru). Hem oyun hem basılı kartlar buradan beslenir. |
| `oyun-motoru.js` | Oyun kuralları. Ekrandan bağımsızdır, Node ile test edilebilir. |
| `oyun.js` | Ekranlar, bilgisayar rakip, pratik modu, çevrim içi oda |
| `ikonlar.js` | Oyundaki bütün ikonların çizimleri (SVG). Basılı setteki simgelerle aynı nesneler kullanılır. |
| `ag.js` | "Özel Linkle" modu (PeerJS/WebRTC, kendi sunucumuz yok) |
| `kartlar.html` | Basılabilir set. `?yeni=1` yalnızca sonradan eklenen 54 kartı gösterir. |
| `analiz.html` | Cevap kayıtlarının analizi |
| `baski/` | Hazır PDF'ler: eski 66 kart, yeni 54 kart, baskı kılavuzu |
| `kontrol/` | Yeni 54 soru için tarihçi kontrol listesi (kitaptaki dayanak cümleleriyle) |

README'de geçen `YAYINLAMA.md` ve `../testler/` bu depoda yok.

## Sorular

- Ünite başına 40 kart: bilgi 10, kanıt 8, kronoloji 7, kavram 7, altın 8. Üç ünitede toplam 120. Türler arasındaki denge korunmalı.
- Kimlik: `ünite-TürNo`. B bilgi, K kanıt, R kronoloji, V kavram, A altın (örnek `2-K6`).
- `cevap` 0'dan başlar. Kesme işareti olarak `’` kullanılır. Alanların tam listesi README'de.
- `set: 2` olan 54 soru sonradan eklendi. `set` alanı olmayan 66 soru ilk settir ve bir tarihçi tarafından onaylandı.
- Kaynak: MEB 9. Sınıf Tarih Ders Kitabı, 2026 baskısı (263 sayfa, PDF sayfa numarası basılı numarayla aynı). Kitap depoda yok, MEB sitesinden indirilir. 2025 baskısında sayfalar kayık ve içerik yer yer farklı.

Yeni soru yazarken veya soru değiştirirken:

1. Yalnızca kitapta açıkça yazan bilgiyi kullan ve dayanak cümleyi kartta yazan sayfada doğrula.
2. Eski sorularla aynı şeyi soran soru yazma.
3. Tek doğru cevap olsun. Doğru şık uzunluğundan veya hep aynı yerde olmasından anlaşılmasın.
4. `kartlar.html` içinde taşan kart olmadığını kontrol et (taşan karta `data-tasiyor` yazılır).
5. Kart değişirse `baski/` PDF'lerini yeniden üret.

## Verilmiş kararlar

- Kartlar basıldı (17 Aralık 2026). Soru metinleri, şıklar, cevaplar ve kart tasarımı artık değiştirilmez.
- Kavram kartları basılı oyunda Tabu gibi oynanır (yasaklı kelimeleri söylemeden anlatma). Sanalda normal 4 şıklı soru olarak gelir. Böyle kalacak.
- Kartlardaki "Yanlışsa rakibe geçer" yazısı ilk sürümden beri var, kalacak. Altın kartlarda "Doğruysa +1 kare daha" yazar.

## Dikkat

- `.js` veya `.css` değişince `index.html`, `analiz.html`, `kartlar.html` ve `oyun.js` içindeki `?v=` sayısını artır. Artırılmazsa tarayıcılar eski dosyayı gösterir. Şu an `v=10` (`kartlar.html` `v=8`; kullandığı dosyalar değişmedi).
- Çevrim içi rakipten gelen veriye güvenme. `oyun.js` içindeki `misafirEylemi`, `durumGecerli` ve `renkGecerli` denetimlerini kaldırma. Oyun durumuna yeni alan eklersen `durumGecerli`yi de güncelle. Ekrana yazılan metinleri `esc()` ile geçir.
- Depo herkese açık. Kişisel bilgi, şifre veya ders kitabının kendisi eklenmemeli.
- Kullanıcı istemeden GitHub'a gönderme. Kullanıcı dosyaları genellikle GitHub sayfasından elle yüklüyor, değişen dosyaların listesini ver.

## Bekleyen işler (17 Aralık 2026)

- [ ] Yeni 54 soruyu tarihçi onaylayacak. Onaydan önce kart bastırılmamalı.
- [ ] 1-K5: Açıklamadaki Celâlî İsyanları cümlesi 2025 kitabında vardı, 2026 kitabında yok. Silinmesi önerildi, karar bekliyor.
- [ ] 1-B3: Kartta sayfa 26 yazıyor, bilgi s. 27'de. "26-27" yapılması önerildi, karar bekliyor.
- [ ] Kurallarda 30 saniyelik kum saati var ama kavram kartı 1 dakika istiyor. "Kum saati iki kez çevrilir" cümlesi önerildi, karar bekliyor.
- [ ] Arayüz yenileme (yalnızca plan, başlanmadı):
  - Pembe-turuncu geçiş ve emojiler yerine tarihî bir görünüm. Öneri: minyatür tarzı, parşömen zemin, lacivert `#24365A`, kiremit `#B5522B`, altın `#C9A227`, krem `#F6ECD6`.
  - Kullanıcı emojileri tamamen kaldırmak istemiyor, ChatGPT ile üretilecek tarihî görsellere dönüştürmeyi düşünüyor. Hata riski yüzünden insan yerine nesne çizdirilmesi önerildi.
  - Soru ekranı sade kalmalı. Kart türü renkleri basılı kartlarla aynı kalmalı.
  - Sonraki aşama fikirleri: kronolojide sürükleyerek sıralama, ünite geçiş sahnesi, kapatılabilir ses.
  - Stil seçimi ve proje teslim tarihi kullanıcıya soruldu, cevap bekleniyor.
- [ ] Yapay zekâ kullanımının beyanı için 2204-A kuralı danışman öğretmene sorulacak.
