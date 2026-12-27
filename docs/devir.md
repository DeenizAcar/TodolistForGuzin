# Devir notu

## Şu anki durum (2026-12-27)

- **Son yapılan:** Yan komşu Pelinsu (`js/neighbor.js`). İlk girişte tanışma notu; not okunduktan sonra 1 gün girilmezse kapıya not, 2 gün girilmezse 1 eşya, sonraki her gün +1 (elinde en fazla 3). Final haftası (`FINALS`, 4-10 Ocak 2027 varsayıldı, Deniz'den teyit bekliyor) en fazla 1. Güreş ilk eşyayı, sonra her 2 not bir eşyayı geri getirir; hepsi dönünce +3 yıldız.
- Eşyalar silinmez, `nb.taken` içinde durur. Canlılar, fotoğraflı/klasörlü eşyalar ve çöp kutusu alınmaz. Panelde durdur / hepsini geri ver var. Fidye fotoğrafı istenmedi.
- Ana odaya kim girerse girsin giriş sayılır; Deniz izlemek için `/yonetim` kullanmalı.

### Önceki iş (2026-12-20)

- **Yapılan:** Marvel paketi 1: Doom maskesi, Mjolnir (günde 5 not bitince kalkar), H.E.R.B.I.E. (uçar), Iron Man zırhı/kaskı, ark reaktörü, Latverya duvar kağıdı. Çizimler `js/marvel.js`.
- **Nerede kalındı:** paket 1 yayınlandı; limit bittiği için gerisi yapılmadı. Deniz hepsini onayladı.
- **Sıradaki adım (onaylı):** Doomsday sınav sayacı (tarih girilir, son 3 gün yeşil yanar), haftalık Doom boss'u (biten not = hasar, 20 can, +15 yıldız; geri alınca hasar da düşsün), Doom tahtı (~100), kediye yeşil pelerin, iki portal arası kedi geçişi, çizgi roman duvar kağıdı, J.A.R.V.I.S. ekranı (kalan notları söyler).
- **Kesin kural:** Kaptan Amerika ile ilgili HİÇBİR şey ekleme.

## Dikkat

- Yayın: `main`'e push edilince GitHub Pages kendisi yayınlar (~1 dk). Derleme adımı yok.
- Test: `python -m http.server 5173`, sonra `/?yerel&saat=20`. `?yerel` gerçek odaya dokunmaz.
- Her yayında `sw.js` içindeki `CACHE` adını artır; yeni dosyayı `ASSETS`'e ekle.
- Para birimi yıldız; veritabanındaki alan adı hâlâ `hearts`.
- `firestore.rules` bilerek şablon: gerçek e-postalar sadece Firebase konsolunda (repo herkese açık).
- Yönetim paneli: `/yonetim`.
