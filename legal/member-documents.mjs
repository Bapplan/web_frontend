// Source of truth for the public Indonesian member documents.
// Set reviewStatus to 'published' only after the owner approves the effective text and publication basis.
export const legalSettings = {
  brand: 'Ikan Bakar Kalianak',
  app: 'Kalianak Member',
  email: 'kalianaktech@gmail.com',
  location: 'Surabaya, Indonesia',
  controllerName: 'CV. IKAN KALIANAK BERJAYA',
  postalAddress: 'Jl. Kalianak Barat No. 68-B, Genting Kalianak, Asem Rowo, Kota Surabaya, Jawa Timur, Indonesia',
  updated: '13 Oktober 2026',
  updatedISO: '2026-10-13',
  reviewStatus: 'published',
  origin: 'https://www.ikanbakarkalianak.com',
};

export const memberDocuments = [
  {
    slug: 'privacy',
    navLabel: 'Kebijakan Privasi',
    title: 'Kebijakan Privasi',
    description: 'Bagaimana Kalianak Member menangani kartu member, profil, transaksi, poin, dan pilihan privasi Anda.',
    intro: 'Kartu member Anda, pilihan Anda. Berikut penjelasan tentang data yang digunakan untuk menjalankan Kalianak Member, alasan penggunaannya, dan cara menghubungi kami.',
    summary: [
      ['Mulai tanpa formulir', 'Kartu member dapat dibuka tanpa nama, nomor telepon, atau kata sandi. Kartu anonim tetap memiliki pengenal dan riwayat poin.'],
      ['Fitur sesuai pilihan', 'Foto profil, kamera, dan notifikasi digunakan sesuai fitur yang Anda pilih dan izin yang tersedia di perangkat.'],
      ['Ada jalur bantuan', 'Anda dapat meminta informasi, perbaikan data, atau penghapusan akun melalui email dukungan.'],
    ],
    sections: [
      {
        id: 'pengelola', title: '1. Tentang kebijakan ini',
        paragraphs: [
          `${legalSettings.controllerName}, pengelola Ikan Bakar Kalianak, bertanggung jawab atas layanan Kalianak Member dan bertindak sebagai pengendali data pribadi yang dijelaskan dalam kebijakan ini.`,
          `Alamat pengelola: ${legalSettings.postalAddress}.`,
          'Kebijakan ini mencakup aplikasi Kalianak Member dan versi web/PWA-nya, serta penggunaan situs restoran yang berkaitan dengan layanan member. Kebijakan aplikasi POS internal disajikan terpisah.',
          'Untuk pertanyaan mengenai data pribadi atau penggunaan hak Anda, hubungi kalianaktech@gmail.com. Tidak semua fitur tersedia pada setiap versi aplikasi atau perangkat.',
        ],
      },
      {
        id: 'data', title: '2. Data yang digunakan',
        table: {
          headers: ['Jenis data', 'Kapan dan untuk apa'],
          rows: [
            ['Kartu dan sesi member', 'Pengenal kartu, token sesi, status akun, waktu pembuatan dan penggunaan. Diperlukan untuk membuka kartu, mengenali sesi Anda, dan menunjukkan QR kepada kasir.'],
            ['Profil yang Anda berikan', 'Nama tampilan, nama, email, nomor telepon, foto profil, dan tanggal lahir apabila diisi atau sudah tersimpan pada akun lama. Digunakan untuk profil, layanan member, dan bantuan akun.'],
            ['Identitas yang dihubungkan', 'Pengenal akun Google atau Apple dan data verifikasi yang tersedia saat Anda memilih fitur perlindungan atau pemulihan yang didukung. Kami tidak menerima kata sandi Google atau Apple Anda.'],
            ['Pesanan dan loyalitas', 'Pesanan yang terhubung dengan kartu, hidangan, nilai transaksi, pembayaran yang tercatat, saldo dan perubahan poin, tingkat keanggotaan, serta aktivitas promo, referral, atau bonus yang Anda gunakan.'],
            ['Data teknis dan keamanan', 'Alamat IP, informasi browser/perangkat atau platform, waktu penggunaan, serta catatan sesi dan kesalahan layanan. Digunakan untuk menjalankan dan menjaga layanan serta menangani masalah.'],
            ['Notifikasi', 'Token pengiriman notifikasi, platform perangkat, dan catatan pengiriman apabila notifikasi diaktifkan pada aplikasi yang mendukungnya.'],
            ['Permintaan bantuan', 'Alamat email, isi pesan, dan informasi yang Anda kirim untuk bantuan atau permintaan terkait data pribadi.'],
          ],
        },
        paragraphs: ['Anonim berarti Anda tidak perlu memberikan identitas pribadi saat mulai. Kartu tetap dapat dikaitkan dengan transaksi dan informasi teknis, sehingga kami tetap memperlakukannya sebagai data yang perlu dilindungi.'],
      },
      {
        id: 'tujuan', title: '3. Tujuan dan dasar penggunaan',
        bullets: [
          'Menyediakan kartu member, menyimpan sesi, dan menghubungkan transaksi dengan kartu yang ditunjukkan kepada kasir.',
          'Menghitung dan menampilkan poin, tingkat keanggotaan, riwayat, serta penggunaan manfaat sesuai ketentuan program.',
          'Menjalankan fitur profil, perlindungan, pemulihan akun, promo, dan notifikasi yang tersedia dan Anda pilih.',
          'Menjawab permintaan bantuan, melindungi layanan dari penyalahgunaan, memperbaiki gangguan, serta memenuhi kewajiban pencatatan yang berlaku.',
        ],
        paragraphs: ['Dasar pemrosesan bergantung pada tujuannya: penyediaan layanan yang Anda minta, persetujuan untuk fitur opsional jika diperlukan, kewajiban hukum, atau kepentingan yang sah dengan memperhatikan hak Anda. Izin perangkat bukan persetujuan umum untuk semua penggunaan data. Kami tidak menjual data pribadi.'],
      },
      {
        id: 'izin', title: '4. Kamera, foto, dan notifikasi',
        bullets: [
          'Kamera digunakan untuk memindai QR ketika Anda membuka fitur pemindaian. Hasil kode digunakan untuk menjalankan fitur terkait; pemindaian tidak digunakan untuk pengenalan wajah.',
          'Jika Anda memilih mengunggah foto profil, berkas yang dipilih dikirim dan disimpan sebagai foto profil. Foto dapat diakses melalui tautan media; jangan mengunggah dokumen identitas atau gambar yang bersifat sensitif.',
          'Aplikasi yang mendukung notifikasi dapat meminta izin perangkat. Jika diaktifkan, token perangkat digunakan untuk mengirim pemberitahuan terkait layanan atau informasi member. Anda dapat mematikan notifikasi di pengaturan perangkat.',
          'Izin kamera atau notifikasi dapat ditolak. Penolakan membatasi fitur terkait, tetapi tidak diperlukan untuk menampilkan kartu member kepada kasir.',
        ],
      },
      {
        id: 'pihak-lain', title: '5. Penyedia layanan dan pihak lain',
        bullets: [
          'Petugas Kalianak yang berwenang menggunakan data yang diperlukan untuk pelayanan, transaksi, loyalitas, dan bantuan pelanggan.',
          'Penyedia hosting, penyimpanan, dan dukungan teknis memproses data yang diperlukan untuk menjalankan layanan.',
          'Google/Firebase Cloud Messaging dan, pada iOS, layanan notifikasi Apple membantu pengiriman notifikasi. Google atau Apple juga terlibat bila Anda menggunakan fitur penghubungan identitas yang tersedia.',
          'Pada situs utama restoran, browser dapat menghubungi Google Fonts dan penyedia pustaka tampilan untuk memuat font atau tampilan halaman. Halaman dokumen member ini memakai font lokal dan tidak memuat iklan; pada produksi, Cloudflare Web Analytics dapat memuat beacon teknis untuk pengukuran penggunaan.',
          'Informasi dapat diberikan untuk memenuhi kewajiban hukum, permintaan otoritas yang sah, atau penyelesaian sengketa sesuai ketentuan yang berlaku.',
        ],
        paragraphs: ['Penyedia tertentu dapat memproses informasi di luar Indonesia. Kami tidak menyatakan bahwa seluruh data selalu disimpan di Indonesia. Pemrosesan oleh penyedia dan transfer data perlu mengikuti ketentuan pelindungan data yang berlaku. Tautan ke Instagram, WhatsApp, atau layanan lain membawa Anda ke layanan dengan kebijakan privasinya sendiri.'],
      },
      {
        id: 'penyimpanan', title: '6. Penyimpanan dan keamanan',
        paragraphs: [
          'Data kartu dan profil disimpan selama akun masih digunakan dan belum dihapus. Catatan transaksi dan poin dapat tetap disimpan untuk pencatatan usaha, audit, penanganan sengketa, atau kewajiban hukum. Catatan teknis dan notifikasi juga dapat tetap tersimpan untuk dukungan dan keamanan layanan.',
          'Penghapusan profil tidak otomatis menghapus seluruh catatan transaksi, poin, teknis, dan notifikasi yang terkait. Rincian data yang tetap disimpan, alasannya, dan masa penyimpanannya dapat diminta melalui email dukungan. Masa penyimpanan dan siklus penghapusan salinan cadangan belum ditetapkan secara spesifik dalam dokumen ini; tidak ada janji durasi tertentu.',
          'Layanan produksi memakai koneksi HTTPS dan pengendalian akses. Data sesi tersimpan pada perangkat agar kartu dapat dibuka kembali; mekanisme penyimpanan bergantung pada platform. Lindungi perangkat Anda dan jangan membagikan kode QR, token akses, atau kredensial akun kepada pihak lain. Tidak ada sistem yang dapat menjamin keamanan mutlak.',
        ],
      },
      {
        id: 'hak', title: '7. Pilihan dan hak Anda',
        bullets: [
          'Mengakses informasi tentang data pribadi Anda dan meminta salinan sesuai ketentuan yang berlaku.',
          'Memperbarui profil yang tersedia di aplikasi atau meminta perbaikan informasi yang tidak tepat.',
          'Menarik persetujuan untuk pemrosesan opsional, mengubah izin perangkat, atau meminta pembatasan pemrosesan sesuai dasar dan ketentuan yang berlaku.',
          'Meminta penghapusan akun dan data pribadi melalui aplikasi atau email, dengan memperhatikan verifikasi kepemilikan dan data yang wajib atau perlu dipertahankan secara sah.',
          'Menyampaikan pertanyaan atau keberatan tentang penggunaan data kepada dukungan kami dan menggunakan jalur pengaduan yang tersedia menurut hukum.',
        ],
        paragraphs: ['Kami dapat meminta informasi secukupnya untuk memastikan permintaan berasal dari pemilik kartu. Jangan mengirim kata sandi, OTP, kode QR aktif, atau token akses melalui email. Permintaan dapat dibatasi jika diperlukan untuk memenuhi kewajiban hukum atau melindungi hak pihak lain; alasannya akan dijelaskan.'],
        link: { href: '/member/delete-account/', label: 'Lihat cara meminta penghapusan akun' },
      },
      {
        id: 'anak', title: '8. Pengguna anak',
        paragraphs: ['Kalianak Member tidak dirancang khusus untuk anak. Penggunaan layanan dan pemrosesan data anak perlu melibatkan persetujuan orang tua atau wali sesuai ketentuan yang berlaku. Orang tua atau wali dapat menghubungi kami mengenai data anak yang berada dalam tanggung jawabnya.'],
      },
      {
        id: 'perubahan', title: '9. Perubahan dan kontak',
        paragraphs: ['Perubahan kebijakan akan ditampilkan pada halaman ini bersama tanggal pembaruannya. Perubahan yang memerlukan pemberitahuan atau persetujuan tambahan akan ditangani sesuai ketentuan yang berlaku. Menggunakan layanan bukan berarti memberikan persetujuan otomatis untuk seluruh pemrosesan opsional.', 'Hubungi Ikan Bakar Kalianak melalui kalianaktech@gmail.com untuk pertanyaan tentang kebijakan ini atau permintaan terkait data pribadi.'],
      },
    ],
  },
  {
    slug: 'terms', navLabel: 'Syarat Keanggotaan', title: 'Syarat Keanggotaan',
    description: 'Ketentuan penggunaan kartu member dan program poin Ikan Bakar Kalianak.',
    intro: 'Panduan sederhana untuk menggunakan kartu member Kalianak dan menikmati manfaatnya dengan jelas dan aman.',
    summary: [
      ['Satu kartu, satu riwayat', 'Tunjukkan kartu Anda kepada kasir agar transaksi yang memenuhi syarat terhubung dengan member yang tepat.'],
      ['Poin mengikuti program', 'Perolehan, penukaran, dan promo mengikuti aturan yang berlaku di restoran pada saat transaksi.'],
      ['Jaga akses kartu', 'Kartu anonim bergantung pada akses perangkat. Gunakan perlindungan akun jika tersedia agar lebih mudah dipulihkan.'],
    ],
    sections: [
      { id: 'layanan', title: '1. Layanan Kalianak Member', paragraphs: ['Kalianak Member adalah layanan kartu member digital dan loyalitas Ikan Bakar Kalianak. Aplikasi menyediakan kartu QR, informasi poin dan tingkat keanggotaan, riwayat yang terhubung, menu, dan fitur member yang tersedia pada versi yang Anda gunakan.', 'Layanan memerlukan koneksi internet. Fitur dan ketersediaannya dapat berbeda antara aplikasi Android, iOS, dan web/PWA. Aplikasi bukan jaminan ketersediaan hidangan, layanan pesan antar, atau manfaat di luar ketentuan yang diumumkan.'] },
      { id: 'kartu', title: '2. Kartu anonim dan perlindungan akun', paragraphs: ['Anda dapat mulai dengan kartu anonim tanpa nama, nomor telepon, atau kata sandi. Tunjukkan QR kepada kasir saat transaksi; sampaikan jika kartu atau member yang terhubung belum tepat sebelum pembayaran diselesaikan.', 'Kartu anonim yang tidak dilindungi dapat sulit dipulihkan jika akses perangkat atau sesi hilang. Google atau Apple dapat digunakan untuk perlindungan dan pemulihan pada versi yang mendukungnya; fitur tersebut belum tersedia pada semua aplikasi native.', 'Akun perlu dilindungi sebelum penukaran poin. Kami tidak menjanjikan pemulihan kartu jika kepemilikan tidak dapat diverifikasi. Hubungi dukungan bila Anda membutuhkan bantuan.'] },
      { id: 'poin', title: '3. Perolehan dan penukaran poin', bullets: ['Poin diberikan untuk transaksi yang memenuhi syarat dan telah diselesaikan sesuai aturan program di restoran.', 'Jumlah poin, ambang tingkat member, syarat promo, penukaran, dan pembatasannya mengikuti aturan yang berlaku. Konfirmasikan manfaat atau penukaran dengan petugas sebelum pembayaran.', 'Poin bukan saldo uang, tidak dapat ditarik sebagai uang tunai, dan tidak otomatis dapat dipindahkan ke kartu lain.', 'Pembatalan, koreksi transaksi, atau pengembalian dana dapat mengubah poin terkait. Jika terdapat perbedaan, hubungi dukungan dengan informasi transaksi yang relevan.', 'Perubahan program tidak boleh mengabaikan hak pelanggan atau kewajiban pemberitahuan yang berlaku.'] },
      { id: 'menu', title: '4. Menu dan transaksi', paragraphs: ['Menu, harga, pilihan hidangan, dan ketersediaan dapat berubah. Konfirmasi akhir pesanan dan pembayaran mengikuti layanan restoran yang Anda gunakan.', 'Jika fitur pemesanan tersedia, ikuti petunjuk yang ditampilkan. Ketentuan pesanan, pembatalan, atau pembayaran dijelaskan pada alur terkait atau oleh petugas; halaman ini tidak membuat janji layanan yang tidak tersedia.'] },
      { id: 'penggunaan', title: '5. Penggunaan yang wajar', bullets: ['Gunakan kartu dan informasi yang benar; jangan menggunakan identitas atau kartu orang lain tanpa izin.', 'Jangan membagikan kode QR atau kredensial untuk penyalahgunaan poin, membuat klaim bonus palsu, atau mengganggu layanan.', 'Aktivitas yang terindikasi penyalahgunaan dapat diperiksa dan akses dapat dibatasi untuk melindungi layanan. Hubungi dukungan jika Anda merasa pembatasan tidak tepat.', 'Ketentuan ini tidak mengurangi hak konsumen yang dilindungi hukum.'] },
      { id: 'privasi', title: '6. Privasi dan penghapusan akun', paragraphs: ['Penggunaan data dijelaskan dalam Kebijakan Privasi. Anda dapat menutup kartu melalui fitur penghapusan akun atau mengirim permintaan melalui email. Kartu yang dihapus tidak dapat dipakai lagi; sisa poin tidak otomatis dipindahkan atau diuangkan.', 'Data yang rencananya tetap disimpan dan keterbatasan penghapusan dijelaskan pada halaman Penghapusan Akun.'], link: { href: '/member/privacy/', label: 'Baca Kebijakan Privasi' } },
      { id: 'bantuan', title: '7. Perubahan dan bantuan', paragraphs: ['Ketentuan dapat diperbarui sesuai perubahan layanan dan program member, dengan memperhatikan kewajiban pemberitahuan yang berlaku. Tanggal pembaruan ditampilkan pada halaman ini.', 'Untuk masalah akun, poin, transaksi, atau penggunaan aplikasi, hubungi kalianaktech@gmail.com. Jelaskan masalah dan sertakan informasi secukupnya, tanpa kata sandi, OTP, atau QR aktif.'] },
    ],
  },
  {
    slug: 'delete-account', navLabel: 'Penghapusan Akun', title: 'Penghapusan Akun',
    description: 'Cara meminta penghapusan akun Kalianak Member melalui aplikasi atau email, termasuk informasi tentang data yang tetap disimpan.',
    intro: 'Ingin berhenti menggunakan Kalianak Member? Anda dapat memulai permintaan dari aplikasi atau melalui email, termasuk jika aplikasi sudah dihapus dari ponsel Anda.',
    summary: [
      ['Dari aplikasi', 'Buka Profil, pilih Hapus akun member, lalu baca dan konfirmasi permintaan.'],
      ['Tanpa aplikasi', 'Kirim permintaan ke kalianaktech@gmail.com. Tidak perlu memasang ulang aplikasi untuk memulai permintaan.'],
      ['Pahami akibatnya', 'Akses kartu ditutup dan profil dihapus. Sebagian catatan terkait masih dapat tersimpan sebagaimana dijelaskan di bawah.'],
    ],
    sections: [
      { id: 'permintaan-email', title: '1. Meminta melalui email', paragraphs: ['Kirim email ke kalianaktech@gmail.com dengan subjek “Permintaan penghapusan akun Kalianak Member”. Tombol di bawah membuka aplikasi email Anda; permintaan baru dikirim setelah Anda menekan kirim di aplikasi email.', 'Jika ada, gunakan alamat email yang berkaitan dengan akun Anda. Jelaskan informasi secukupnya untuk membantu kami menemukan kartu, misalnya nama tampilan dan tanggal perkiraan transaksi. Untuk kartu anonim yang tidak dapat diakses, jelaskan situasinya agar kami dapat membantu memeriksa kepemilikan.'], bullets: ['Jangan kirim kata sandi Google/Apple, OTP, QR aktif, token sesi, atau dokumen identitas pada email awal.', 'Kami akan menghubungi Anda melalui email untuk verifikasi seperlunya, status permintaan, dan penjelasan waktu penanganan.', 'Permintaan harus berasal dari pemilik akun atau pihak yang memiliki kewenangan yang dapat diverifikasi.'], emailAction: true },
      { id: 'dari-aplikasi', title: '2. Menghapus dari aplikasi', steps: ['Buka Kalianak Member pada perangkat yang masih dapat mengakses kartu Anda.', 'Masuk ke tab Profil dan pilih “Hapus akun member”.', 'Baca konfirmasi, lalu lanjutkan jika Anda ingin menutup kartu tersebut.'], paragraphs: ['Menghapus instalasi aplikasi atau memilih Keluar tidak menghapus akun di server. Bila tombol penghapusan gagal atau Anda tidak lagi memiliki akses, gunakan jalur email di atas.'] },
      { id: 'yang-dihapus', title: '3. Apa yang dihapus atau dinonaktifkan', bullets: ['Kartu dinonaktifkan sehingga tidak dapat digunakan lagi, dan sesi akses akun dicabut.', 'Nama dan informasi profil yang tersimpan pada akun dihapus atau dikosongkan: termasuk nama tampilan, email/nama pada akun lama, nomor telepon, tanggal lahir, serta foto profil.', 'Identitas Google/Apple atau identitas pemulihan yang terhubung dilepas dari member. Informasi perangkat/IP pada catatan sesi dikosongkan.', 'Saldo poin tidak otomatis dipindahkan ke kartu baru atau dikonversi menjadi uang.'], paragraphs: ['Penghapusan akun Kalianak Member tidak menghapus akun Google atau Apple Anda.'] },
      { id: 'yang-disimpan', title: '4. Data yang masih tersimpan', paragraphs: ['Implementasi saat ini mempertahankan referensi kartu yang sudah dinonaktifkan, catatan pesanan/transaksi, dan buku besar poin agar pencatatan transaksi tetap utuh. Token perangkat notifikasi aktif dihapus saat tombol penghapusan profil diproses; log pengiriman, sebagian catatan referral, dan persetujuan komunikasi dapat tetap tersimpan.', 'Karena itu, tombol penghapusan tidak berarti seluruh data terkait langsung hilang dari semua sistem. Melalui permintaan email, Anda dapat meminta penjelasan atau pemeriksaan lebih lanjut mengenai data yang terkait dengan kartu Anda.', 'Kebutuhan dan batas waktu penyimpanan tiap kategori, serta penghapusan dari salinan cadangan, belum ditetapkan secara spesifik dalam dokumen ini. Tidak ada janji durasi tertentu atau bahwa seluruh data akan hilang dari semua sistem.'], link: { href: '/member/privacy/#penyimpanan', label: 'Lihat bagian penyimpanan data' } },
      { id: 'bantuan', title: '5. Butuh bantuan?', paragraphs: ['Jika Anda hanya ingin menghentikan notifikasi, Anda dapat mematikannya melalui pengaturan perangkat. Jika yang Anda inginkan adalah penghapusan akun atau data, gunakan jalur aplikasi atau email yang dijelaskan di atas.', 'Kontak layanan dan privasi Kalianak Member: kalianaktech@gmail.com.'] },
    ],
  },
];
