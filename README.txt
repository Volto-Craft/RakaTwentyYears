Ekstrak seluruh ZIP, lalu buka index.html.
Sebelum 14 Desember 2026 20.00 WIB otomatis pindah ke countdown.html.
Three.js dan font diambil dari internet.

Password developer disimpan sebagai hash (PBKDF2-SHA256, 150000 iterasi) di js/gate.js (DEV_SALT, DEV_HASH).
Untuk mengganti password, jalankan (ganti PASSWORD_BARU) lalu tempel hasilnya ke DEV_HASH, dan tempel salt barunya ke DEV_SALT:
node -e "const c=require('crypto'),s=c.randomBytes(16).toString('hex');console.log('salt',s);console.log('hash',c.pbkdf2Sync('PASSWORD_BARU',s,150000,32,'sha256').toString('hex'))"
Catatan: ini hanya menyamarkan password, bukan keamanan penuh, karena game berjalan di browser. Pakai password panjang dan acak.
