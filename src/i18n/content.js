export const content = {
  id: {
    nav: {
      home: "Home",
      portfolio: "Portofolio",
      contact: "Kontak",
      homeLabel: "Beranda",
    },
    ui: {
      themeDark: "Aktifkan tema gelap",
      themeLight: "Aktifkan tema terang",
      langGroup: "Pilih bahasa",
      mainNav: "Navigasi utama",
      back: "Kembali ke portofolio",
      caseStudy: "Studi kasus",
      prototype: "Prototype Figma",
      viewAll: "Lihat semua portofolio",
      role: "Role",
      platform: "Platform",
      tools: "Tools",
      designLink: "Lihat desain",
      certificate: "Lihat sertifikat",
      repo: "Repositori GitHub",
      supervisor: "Pembimbing",
      defended: "Sidang",
      libraryRecord: "Catatan perpustakaan",
      libraryNote:
        "Badan karyanya hanya bisa dibuka dengan akun Gunadarma. Tautan dan QR di atas menuju catatan perpustakaan, bukan berkas penuhnya.",
    },
    hero: {
      kicker: "Portofolio · 2026",
      sub: "IT Support & IT Asset Management · Fresh Graduate S.Kom",
      specialties: "Helpdesk · Hardware & Software Troubleshooting · IT Inventory",
      contact: "Hubungi saya",
      cv: "Download CV",
    },
    idCard: {
      issuer: "Universitas Gunadarma",
      issued: "Jakarta · 2026",
      qrCaption: "PDDIKTI",
      qrLabel: "Pindai untuk membuka catatan PDDIKTI Rafly",
      holder: "Rafly Fadriansyah Ramadhani",
      fields: [
        { label: "Program Studi", value: "Sistem Informasi" },
        { label: "Masa Studi", value: "2022 — 2026" },
        { label: "Gelar", value: "S.Kom" },
      ],
    },
    facts: [
      { label: "Lokasi", value: "Jakarta, Indonesia" },
      { label: "Ketersediaan", value: "Terbuka untuk peran penuh waktu" },
      { label: "Fokus", value: "IT Support & IT Asset Management" },
    ],
    sections: {
      about: "Tentang",
      skills: "Keahlian",
      experience: "Pengalaman",
      education: "Pendidikan",
      publications: "Penulisan",
      organisations: "Organisasi",
      certifications: "Sertifikasi",
      projects: "Projek",
    },
    publications: [
      {
        qr: "skripsi",
        kind: "Skripsi",
        year: "2026",
        title:
          "Deteksi Masa Kedaluwarsa Produk Pangan Otomatis dengan Menggunakan OCR dan NLP",
        detail:
          "Membaca tanggal kedaluwarsa langsung dari foto kemasan: labelnya dideteksi dengan RF-DETR, teksnya dibaca EasyOCR, lalu dirapikan dengan NLP supaya jadi data yang bisa dipantau.",
        supervisor: "Prihandoko, S.Kom., MIT., Ph.D.",
        defended: "18 Agustus 2026",
        href: "https://library.gunadarma.ac.id/repository/deteksi-masa-kedaluwarsa-produk-pangan-otomatis-dengan-menggunakan-ocr-dan-nlp-skripsi",
      },
      {
        qr: "ssm",
        kind: "Penulisan Ilmiah",
        year: "2025",
        title:
          "Pembuatan User Interface Aplikasi Pembayaran Zakat, Infaq, dan Sedekah dengan Menggunakan Pendekatan Teori Jakob's Law dan Cognitive Load",
        detail:
          "Merancang antarmuka aplikasi pembayaran zakat, infaq, dan sedekah dengan pendekatan Jakob's Law dan cognitive load, lalu menguji rancangannya ke pengguna.",
        supervisor: "Dina Agusten, ST, MMSI.",
        defended: "12 September 2025",
        href: "https://library.gunadarma.ac.id/repository/pembuatan-user-interface-aplikasi-pembayaran-zakat-infaq-dan-sedekah-dengan-menggunakan-pendekatan-teori-jakob-s-law-dan-cognitive-load-ssm",
      },
    ],
    about:
      "Fresh graduate S.Kom Program Studi Sistem Informasi Universitas Gunadarma dengan IPK 3,73. Pengalaman saya di IT Asset Management PT Bank Sinarmas Tbk dan IT Support Pemerintah Provinsi DKI Jakarta membentuk cara kerja saya: teliti dengan data inventaris, terbiasa menangani masalah hardware dan software pengguna, serta mendokumentasikan setiap pekerjaan sesuai prosedur. Saya juga memegang sertifikasi BNSP Application Development Design, Oracle Database, SQL Server, dan Fundamental DBMS, jadi nyaman bekerja dengan data dan basis data. Saya terbuka pada peran IT Support, Helpdesk, Technical Support, dan IT Asset Management.",
    skills: [
      {
        title: "IT Support & Operasional",
        items: [
          "Troubleshooting hardware & software",
          "Manajemen aset & inventaris IT",
          "Stock opname & rekonsiliasi data",
          "Google Workspace",
        ],
      },
      {
        title: "Desain & UI/UX",
        items: ["Figma", "Prototipe interaktif", "Perancangan antarmuka", "Adobe Lightroom"],
      },
      { title: "Web", items: ["HTML", "CSS", "PHP", "Laravel"] },
      {
        title: "Basis Data",
        items: ["MySQL", "SQL Server", "Oracle Database", "Fundamental DBMS"],
      },
    ],
    experience: [
      {
        title: "IT Asset Management",
        org: "PT Bank Sinarmas Tbk",
        place: "Jakarta Pusat",
        period: "Sep 2026 — Des 2026",
        type: "Magang",
        duration: "4 bulan",
        points: [
          "Mengelola dan mengategorikan aset IT yang tidak terpakai, serta memverifikasi stok gudang.",
          "Menyiapkan barang untuk penghapusan lengkap dengan dokumentasi dan berita acara serah terima sesuai prosedur internal.",
          "Merekonsiliasi data inventaris dalam jumlah besar dengan hasil stock opname fisik menggunakan Google Workspace.",
        ],
      },
      {
        title: "IT Support Officer",
        org: "Pemerintah Provinsi DKI Jakarta",
        place: "Balai Kota DKI Jakarta",
        period: "Feb 2026 — Mei 2026",
        type: "Magang",
        duration: "4 bulan",
        points: [
          "Memberikan dukungan penyelesaian masalah hardware dan software dasar bagi pengguna.",
          "Melakukan troubleshooting awal pada perangkat pengguna dan sistem perkantoran.",
          "Membantu data entry dan pengolahan data untuk kebutuhan operasional.",
        ],
      },
    ],
    education: [
      {
        title: "Universitas Gunadarma",
        detail: "Sistem Informasi · IPK 3,73",
        period: "2022 — 2026",
      },
      {
        title: "SMA Negeri 23 Jakarta",
        detail: "Jurusan Ilmu Pengetahuan Sosial",
        period: "2019 — 2022",
      },
    ],
    organisations: [
      {
        title: "Staff Politik dan Kesejahteraan Mahasiswa",
        detail: "Badan Eksekutif Mahasiswa FIKTI, Universitas Gunadarma",
        period: "2023 — 2024",
      },
      {
        title: "Staff Media",
        detail:
          "Pemilihan Umum Raya, Badan Eksekutif Mahasiswa FIKTI, Universitas Gunadarma",
        period: "2024",
      },
      {
        title: "Ketua Majelis Perwakilan Kelas",
        detail: "SMA Negeri 23 Jakarta",
        period: "2019 — 2020",
      },
    ],
    certifications: [
      {
        name: "Aptitude Test",
        detail: "Universitas Gunadarma · Jun 2026",
        file: "/certifications/aptitude-test.pdf",
      },
      {
        name: "Application Implementation and Development",
        detail: "Universitas Gunadarma · Jun 2026",
        file: "/certifications/application-implementation-and-development.pdf",
      },
      {
        name: "Application Development Design",
        detail: "Universitas Gunadarma · Sep 2025",
        file: "/certifications/application-development-design.pdf",
      },
      {
        name: "SQL Server for Intermediate",
        detail: "Universitas Gunadarma · Agt 2025",
        file: "/certifications/sql-server-for-intermediate.pdf",
      },
      {
        name: "Oracle for Intermediate",
        detail: "Universitas Gunadarma · Feb 2025",
        file: "/certifications/oracle-for-intermediate.pdf",
      },
      {
        name: "SQL Server for Beginner",
        detail: "Universitas Gunadarma · Agt 2024",
        file: "/certifications/sql-server-for-beginner.pdf",
      },
      {
        name: "JavaScript Programming Language Fundamental",
        detail: "Universitas Gunadarma · Feb 2024",
        file: "/certifications/javascript-programming-language-fundamental.pdf",
      },
      {
        name: "Oracle for Beginner",
        detail: "Universitas Gunadarma · Feb 2024",
        file: "/certifications/oracle-for-beginner.pdf",
      },
      {
        name: "FUNDAMENTAL ERP",
        detail: "Universitas Gunadarma · Agt 2023",
        file: "/certifications/fundamental-erp.pdf",
      },
      {
        name: "FUNDAMENTAL DBMS",
        detail: "Universitas Gunadarma · Feb 2023",
        file: "/certifications/fundamental-dbms.pdf",
      },
    ],
    projectList: [
      { key: "londry", to: "/portofolio/londry" },
      { key: "expiry", to: "/portofolio/expiry" },
      { key: "novagrade", to: "/portofolio/novagrade" },
      { key: "tokobunga", to: "/portofolio/tokobunga" },
      { key: "homeevent", to: "/portofolio/homeevent" },
      { key: "zakatinfak", to: "/portofolio/zakatinfak" },
    ],
    portfolio: {
      title: "Portofolio",
      intro:
        "Kumpulan proyek UI/UX dan pengembangan web dari perkuliahan, mulai dari riset, perancangan antarmuka, sampai implementasi.",
      index: "Karya terpilih",
    },
    projects: {
      novagrade: {
        name: "NovaGrade",
        year: "2026",
        type: "Proyek Sertifikasi · Aplikasi Web",
        tags: "Web Development · Sistem Informasi",
        overview:
          "Sistem informasi nilai sekolah: siswa mengecek nilainya sendiri lewat NIS, admin mengurus data master dan ploting kurikulum, guru menginput dan memvalidasi nilai.",
        role: "Developer",
        platform: "Aplikasi Web",
        tools: "Laravel 13, PHP, SQLite, Bootstrap 5",
        repo: "https://github.com/RaflyFadriansyahRamadhani/Novagrade",
        note: "Tampilannya diambil dari aplikasi yang benar-benar berjalan, dengan data dari seeder: satu admin, dua guru, enam siswa, dan tujuh belas baris nilai.",
        intro:
          "Aplikasi web Laravel untuk mengelola nilai siswa sekolah menengah. Halaman depan terbuka tanpa login: siswa memasukkan NIS dan melihat daftar nilainya yang sudah divalidasi, lengkap dengan nilai akhir dan status kelulusan. Di belakangnya admin mengurus data master dan ploting kurikulum, sementara guru menginput nilai satu kelas sekaligus lalu memvalidasinya.",
        sections: [
          {
            title: "Latar Belakang",
            kind: "text",
            text: "Nilai di sekolah biasanya berpindah lewat buku leger dan file Excel yang dipegang tiap guru. Rekapnya baru digabung di akhir semester, dan siswa tahu hasilnya hanya kalau bertanya ke wali kelas. NovaGrade menyatukan tiga pekerjaan itu di satu tempat: mencatat komponen nilai, menghitung nilai akhir, dan membuka hasil yang sudah divalidasi untuk siswa.",
          },
          {
            title: "Masalah",
            kind: "list",
            items: [
              "Rekap nilai tersebar di banyak file, rawan salah salin saat digabung",
              "Nilai akhir dihitung manual, jadi hasilnya bisa beda antar guru",
              "Siswa tidak bisa mengecek nilainya sendiri tanpa bertanya",
              "Data master kelas, guru, siswa, dan mata pelajaran tidak punya satu sumber",
              "Nilai yang belum divalidasi berisiko terbaca siswa seolah sudah final",
            ],
          },
          {
            title: "Dua Sisi Aplikasi",
            kind: "features",
            items: [
              {
                title: "Halaman publik",
                desc: "Tanpa login. Siswa memasukkan NIS dan melihat nilai tugas, UTS, UAS, nilai akhir, dan status Lulus atau Tidak Lulus untuk tiap mata pelajaran. Hanya nilai yang sudah divalidasi guru yang muncul, dan NIS yang tidak terdaftar mendapat pesan yang jelas.",
              },
              {
                title: "Dashboard admin",
                desc: "CRUD kelas, guru, siswa, dan mata pelajaran, plus ploting kurikulum yang menentukan guru pengampu tiap mata pelajaran di tiap kelas. Admin juga melihat rekap seluruh nilai, memvalidasi baris yang masih pending, dan menghapus nilai yang salah input.",
              },
              {
                title: "Dashboard guru",
                desc: "Guru melihat ploting mengajar dan daftar siswa per kelas yang diampu, lalu menginput nilai satu kelas sekaligus untuk satu mata pelajaran: tugas, UTS, dan UAS dalam satu form.",
              },
            ],
          },
          {
            title: "Aturan Nilai",
            kind: "pairs",
            items: [
              {
                label: "Nilai akhir",
                text: "30% tugas + 30% UTS + 40% UAS, satu angka desimal.",
              },
              {
                label: "Kelulusan",
                text: "Lulus kalau nilai akhirnya minimal 70.",
              },
              {
                label: "Komponen",
                text: "Masing-masing dibatasi 0 sampai 100 lewat validasi di controller, jadi angka di luar rentang ditolak sebelum masuk database.",
              },
            ],
          },
          {
            title: "Struktur Data",
            kind: "text",
            text: "Skemanya dinormalkan. Tabel kelas_mapel jadi tempat ploting: satu mata pelajaran di satu kelas diampu satu guru, dan kombinasi kelas + mapel dibatasi unik supaya mapel yang sama tidak bisa diplot dua kali di kelas yang sama. Tabel nilai menyimpan satu baris per siswa per ploting, unik di pasangan siswa dan kelas_mapel, jadi nilai ganda tidak bisa masuk walaupun ada dua request bersamaan. Kolom nilai_akhir dan status tidak ada di tabel nilai: keduanya dihitung di model Nilai dari nilai_tugas, nilai_uts, dan nilai_uas, sehingga tidak ada data turunan yang bisa berbeda dari komponen aslinya.",
          },
          {
            title: "Yang Dirapikan",
            kind: "list",
            items: [
              "Nama file migration dan method down() disamakan dengan nama tabel sebenarnya, jadi migrate:rollback tidak error lagi",
              "Model memakai nama class PSR-4; file duplikat yang bentrok di filesystem case-sensitive dihapus",
              "Constraint unik ditambahkan di kelas_mapel (kelas, mapel) dan nilai (siswa, kelas_mapel)",
              "Kolom nilai_akhir dan status dihapus dari tabel nilai karena turunan dari kolom lain",
              "Scaffolding Vite dan Tailwind dihapus karena tampilan memakai Bootstrap dari CDN, jadi tidak perlu npm install",
            ],
          },
        ],
      },
      expiry: {
        name: "Expiry Date Detection",
        year: "2026",
        type: "Proyek Pribadi · Penelitian",
        tags: "Computer Vision · OCR",
        overview:
          "Notebook penelitian untuk membaca tanggal kedaluwarsa dari foto kemasan: area tanggal dideteksi dulu, lalu tiga belas variasi praproses dibaca OCR satu per satu.",
        role: "Peneliti, Developer",
        platform: "Notebook (Google Colab)",
        tools: "Python, OpenCV, EasyOCR, Roboflow",
        repo: "https://github.com/RaflyFadriansyahRamadhani/expiry-date-detection",
        note: "Isinya notebook dan enam contoh foto dari dataset; hasil ujinya per gambar, belum ada angka akurasi keseluruhan.",
        intro:
          "Tanggal kedaluwarsa di kemasan jarang tercetak rapi. Biasanya dot matrix, kontrasnya rendah, mengkilap karena plastik atau kaleng, dan mengikuti permukaan yang melengkung. Notebook ini mencoba membaca tanggal itu dari foto biasa, lalu memutuskan statusnya: kedaluwarsa, segera kedaluwarsa, atau masih aman.",
        sections: [
          {
            title: "Latar Belakang",
            kind: "text",
            text: "Membaca satu tanggal dari foto terdengar seperti pekerjaan OCR biasa, sampai fotonya benar-benar diambil: cetakan titik-titik menyatu, bayangan lampu toko memantul di kaleng, dan tanggalnya melengkung mengikuti bentuk kemasan. Satu kali OCR hampir selalu gagal, jadi pendekatannya dibuat berlapis.",
          },
          {
            title: "Masalah",
            kind: "list",
            items: [
              "Cetakan dot matrix membuat huruf dan angka menyatu",
              "Kaleng dan plastik memantulkan cahaya, kontrasnya berubah-ubah",
              "Tanggal ikut melengkung di permukaan kemasan",
              "Format tanggal campur: nama bulan Indonesia atau Inggris, dan bentuk angka seperti dd/mm/yy",
            ],
          },
          {
            title: "Cara Kerja",
            kind: "ordered",
            items: [
              "Foto dikirim ke workflow object detection Roboflow untuk mendapat kotak area tanggal.",
              "Area itu dipotong, dilebarkan, diberi padding putih, dan lebarnya dinormalkan sekitar 800 px.",
              "Tiga belas varian praproses dibuat dari potongan yang sama: CLAHE dan Otsu, erode untuk menyatukan dot matrix, blur, threshold adaptif di kanal LAB, tophat, unsharp masking, dan lainnya.",
              "Setiap varian dibaca EasyOCR dengan bahasa Inggris dan Indonesia.",
              "Teks hasil OCR dibersihkan dengan regex, lalu dicocokkan ke nama bulan dengan toleransi salah ketik, dan ke pola angka seperti dd/mm/yy.",
              "Tanggal paling masuk akal dibandingkan dengan hari ini, lalu keluar status Kedaluwarsa, Segera Kedaluwarsa, atau Aman.",
              "Satu baris hasil per gambar masuk ke CSV, plus gambar debug tiap tahap.",
            ],
          },
          {
            title: "Hasil",
            kind: "text",
            text: "Pada foto kemasan asli, pipeline membaca tanggal seperti 31 JUL 2026, 16 APR 2027, 18-05-2027, 06-05-2027, dan 02-02-2027 dengan benar. Kegagalannya juga dicatat: satu foto terbaca 01-05-2027 dari teks 18.05-2027, dan satu foto berakhir gagal dibaca setelah ketiga belas varian dicoba.",
          },
          {
            title: "Batasan",
            kind: "list",
            items: [
              "Belum ada set evaluasi dan belum ada angka akurasi; yang dilaporkan hasil per gambar",
              "Satu gambar butuh 24 sampai 78 detik karena ketiga belas varian dijalankan berurutan",
              "Tahap deteksi bergantung pada API Roboflow",
              "Masih berupa notebook penelitian, belum aplikasi",
            ],
          },
        ],
      },
      londry: {
        name: "Londry Janjiw",
        year: "2026",
        type: "Proyek Pribadi · Aplikasi Web",
        tags: "Web Development · UI/UX",
        overview:
          "Aplikasi manajemen laundry: mencatat pesanan masuk, mengubah status cucian, dan membiarkan pelanggan melacak pesanannya sendiri.",
        role: "Developer",
        platform: "Web Application",
        tools: "Next.js, TypeScript, Tailwind CSS, Firebase",
        prototype: "https://github.com/RaflyFadriansyahRamadhani/Londry-Janjiw",
        prototypeLabel: "Repositori GitHub",
        linkLabel: "Lihat repositori",
        intro:
          "Aplikasi web untuk usaha laundry kiloan dan satuan. Pesanan dicatat lewat form, tersimpan di Cloud Firestore, dan statusnya bergerak dari Proses ke Selesai. Pelanggan bisa mengecek status cucian sendiri lewat ID pesanan atau nomor telepon, tanpa perlu membuat akun.",
        sections: [
          {
            title: "Latar Belakang",
            kind: "text",
            text: "Usaha laundry harian biasanya mencatat pesanan di buku: nama pelanggan, jenis layanan, tanggal masuk, dan harga. Catatan seperti ini mudah hilang dan sulit dicek ulang saat pelanggan bertanya. Londry Janjiw dibuat sebagai versi digital dari buku itu, sekaligus tempat pelanggan melihat status cuciannya sendiri.",
          },
          {
            title: "Masalah",
            kind: "list",
            items: [
              "Pesanan tercatat di buku, rawan hilang atau tidak terbaca",
              "Pelanggan harus datang atau menelepon untuk menanyakan status cucian",
              "Pemilik tidak punya ringkasan pendapatan yang cepat dilihat",
              "Status pesanan tidak seragam antar karyawan",
            ],
          },
          {
            title: "Solusi",
            kind: "text",
            text: "Aplikasi dengan dua sisi: halaman publik untuk pelanggan dan dashboard untuk pengelola. Pesanan masuk lewat form dan langsung masuk daftar, statusnya diubah satu klik, dan ringkasan pesanan serta pendapatan tampil di dashboard. Pelanggan melacak pesanan lewat halaman Lacak Pesanan.",
          },
          {
            title: "Fitur Utama",
            kind: "features",
            items: [
              {
                title: "Form pesanan",
                desc: "Nama, nomor telepon, jenis layanan, dan harga dicatat dalam satu form; tanggal masuk terisi otomatis.",
              },
              {
                title: "Dashboard pesanan",
                desc: "Jumlah pesanan, yang sudah selesai, yang masih diproses, dan total pendapatan dalam empat kartu ringkas.",
              },
              {
                title: "Ubah status dan hapus",
                desc: "Pesanan ditandai Selesai dengan satu klik dan tanggal keluar terisi otomatis; pesanan yang salah bisa dihapus.",
              },
              {
                title: "Lacak pesanan",
                desc: "Pencarian berdasarkan ID pesanan atau nomor telepon, tanpa akun dan tanpa login.",
              },
              {
                title: "Login admin",
                desc: "Halaman admin dan dashboard terlindungi Firebase Authentication; tanpa sesi, dashboard tidak bisa dibuka.",
              },
              {
                title: "Tema terang dan gelap",
                desc: "Pilihan tema tersimpan di browser, dan dashboard tetap terbaca di kedua tema.",
              },
            ],
          },
          {
            title: "Catatan Teknis",
            kind: "pairs",
            items: [
              {
                label: "Stack",
                text: "Next.js App Router, TypeScript, dan Tailwind CSS untuk antarmuka.",
              },
              {
                label: "Data",
                text: "Cloud Firestore untuk pesanan, dengan satu modul Firebase yang membaca konfigurasi dari environment variable.",
              },
              {
                label: "Autentikasi",
                text: "Firebase Authentication untuk login admin. Mode demo memakai satu akun contoh yang kredensialnya ditampilkan di halaman login.",
              },
              {
                label: "Kualitas kode",
                text: "Build produksi dan pemeriksaan TypeScript bersih; dependensi dipangkas dan file yang tidak terpakai dihapus.",
              },
            ],
          },
          {
            title: "Status",
            kind: "text",
            text: "Repositori berisi versi demo yang bisa dijalankan tanpa database. Daftar harga di dalamnya masih data contoh, bukan tarif resmi, dan mode demo tidak menulis apa pun ke Firestore.",
          },
        ],
      },
      homeevent: {
        name: "Home Event",
        year: "2024",
        type: "Academic Project",
        tags: "UI/UX · Web Development",
        overview:
          "Website event management berbasis web untuk membantu pengguna mengelola dan mempublikasikan acara secara terstruktur.",
        role: "UI/UX Designer, Web Developer",
        platform: "Web Application",
        tools: "Figma, Laravel, MySQL",
        prototype:
          "https://www.figma.com/proto/GowtNzw6fpkx3dHAS5UEYP/PBW-Home-Event--Copy-?page-id=0%3A1&node-id=66-296",
        repo: "https://github.com/RaflyFadriansyahRamadhani/HomeEvent",
        note: "Kode di repositori dibangun ulang dari desain Figma, karena kode aslinya sudah tidak ada.",
        intro:
          "Platform berbasis web yang berfungsi untuk menyalurkan dan memasarkan event kepada masyarakat, dilengkapi dengan artikel dan berita singkat untuk memudahkan pengguna menemukan event terdekat dan relevan.",
        sections: [
          {
            title: "Problem Statement",
            kind: "list",
            items: [
              "Informasi event tersebar di banyak platform",
              "Sulit menemukan event berdasarkan lokasi terdekat",
              "Event komunitas atau skala kecil kurang terekspos",
              "Pengguna harus membuka banyak sumber untuk satu informasi event",
            ],
          },
          {
            title: "Solution",
            kind: "text",
            text: "Home Event dirancang sebagai platform terpusat yang menggabungkan daftar event, artikel, dan berita singkat dalam satu sistem. Pengguna dapat dengan mudah menemukan event, membaca informasi pendukung, serta memperoleh konteks sebelum menghadiri sebuah acara.",
          },
          {
            title: "Core Features",
            kind: "features",
            items: [
              {
                title: "Event Listing",
                desc: "Menampilkan daftar event dengan informasi utama seperti judul, tanggal, lokasi, dan kategori.",
              },
              {
                title: "Search & Category",
                desc: "Fitur pencarian dan filter event untuk mempermudah pengguna menemukan event yang relevan.",
              },
              {
                title: "Event Detail Page",
                desc: "Halaman detail berisi deskripsi lengkap event, waktu, lokasi, dan informasi penyelenggara.",
              },
              {
                title: "Article & News",
                desc: "Artikel dan berita singkat terkait event untuk meningkatkan awareness dan engagement pengguna.",
              },
              {
                title: "Event Publishing",
                desc: "Penyelenggara dapat mempublikasikan event sehingga menjangkau audiens yang lebih luas.",
              },
            ],
          },
          {
            title: "User Flow",
            kind: "ordered",
            items: [
              "User membuka Home Event",
              "User melihat event atau artikel di homepage",
              "User melakukan pencarian atau memilih kategori",
              "User membuka detail event",
              "User mendapatkan informasi lengkap terkait event",
            ],
          },
          {
            title: "UX Considerations",
            kind: "list",
            items: [
              "Layout mengikuti pola website event yang umum digunakan",
              "Informasi disajikan bertahap untuk mengurangi cognitive load",
              "Visual hierarchy memprioritaskan judul, tanggal, dan lokasi",
              "Konsistensi desain antar event dan artikel",
            ],
          },
          {
            title: "Result & Impact",
            kind: "text",
            text: "Home Event membantu pengguna menemukan event dengan lebih cepat, meningkatkan eksposur event komunitas, serta menyatukan informasi event dan berita dalam satu platform yang mudah digunakan.",
          },
        ],
      },
      tokobunga: {
        name: "Website Toko Bunga",
        year: "2024",
        type: "Academic Project",
        tags: "UI/UX · Sistem Basis Data",
        overview:
          "Perancangan antarmuka website toko bunga dengan fokus pada kemudahan eksplorasi produk dan penyajian informasi.",
        role: "UI/UX Designer",
        platform: "Web Application",
        tools: "Figma",
        prototype:
          "https://www.figma.com/proto/hrjijnIJpFQMB2ygiy4mL7/Tugas-SBD?page-id=0%3A1&node-id=65-33",
        intro:
          "Perancangan antarmuka website toko bunga yang berfokus pada kemudahan eksplorasi produk dan proses pembelian, dengan konsep seperti online shop serta dukungan layanan pengantaran untuk memudahkan pembeli.",
        sections: [
          {
            title: "Background",
            kind: "text",
            text: "Pembelian bunga sering dilakukan untuk kebutuhan mendadak seperti hadiah, ucapan, atau acara tertentu. Namun, tidak semua toko bunga memiliki media digital yang memudahkan pelanggan melihat produk, mengetahui harga, dan melakukan pemesanan dengan cepat.",
          },
          {
            title: "Problem Statement",
            kind: "list",
            items: [
              "Pembeli harus datang langsung atau bertanya satu per satu melalui chat",
              "Produk bunga sulit dieksplorasi secara visual",
              "Tidak ada sistem tampilan produk yang rapi seperti online shop",
              "Proses pemesanan kurang praktis",
            ],
          },
          {
            title: "Solution",
            kind: "text",
            text: "Website toko bunga dirancang menyerupai konsep online shop agar mudah dipahami oleh pengguna. Tampilan produk dibuat visual, sederhana, dan informatif sehingga pembeli dapat dengan cepat memilih bunga yang diinginkan tanpa kebingungan.",
          },
          {
            title: "Core Features",
            kind: "features",
            items: [
              {
                title: "Product Listing",
                desc: "Menampilkan berbagai jenis bunga dalam bentuk card produk lengkap dengan foto, nama, dan harga.",
              },
              {
                title: "Product Detail",
                desc: "Halaman detail produk berisi deskripsi singkat, harga, dan informasi tambahan.",
              },
              {
                title: "Category & Explore",
                desc: "Pengelompokan produk untuk memudahkan pembeli menemukan bunga sesuai kebutuhan.",
              },
              {
                title: "Delivery Information",
                desc: "Informasi layanan pengantaran untuk memudahkan pembeli yang tidak bisa datang langsung.",
              },
              {
                title: "Simple Checkout Flow",
                desc: "Alur pemesanan dibuat singkat dan mudah dipahami oleh pembeli.",
              },
            ],
          },
          {
            title: "User Flow",
            kind: "ordered",
            items: [
              "User membuka website toko bunga",
              "User melihat daftar produk atau memilih kategori",
              "User membuka detail produk bunga",
              "User melakukan pemesanan",
              "Bunga diproses dan dikirim ke alamat tujuan",
            ],
          },
          {
            title: "Design Consideration",
            kind: "list",
            items: [
              "Tampilan dibuat menyerupai online shop agar familiar",
              "Fokus pada visual produk bunga",
              "Minim teks agar pengguna cepat mengambil keputusan",
              "Navigasi sederhana dan mudah diakses",
            ],
          },
          {
            title: "Result",
            kind: "text",
            text: "Dengan desain ini, pembeli dapat dengan mudah melihat produk bunga, memahami harga, serta melakukan pemesanan tanpa proses yang rumit. Website membantu toko bunga menjangkau pelanggan lebih luas dan meningkatkan kenyamanan pembelian.",
          },
        ],
      },
      zakatinfak: {
        name: "Aplikasi Zakat, Infak, dan Sedekah",
        year: "2025",
        type: "Academic Project · Penelitian Ilmiah",
        tags: "UI/UX · Penelitian Ilmiah",
        overview:
          "Perancangan UI aplikasi ZIS dengan pendekatan Jakob's Law dan Cognitive Load untuk menciptakan pengalaman pengguna yang sederhana dan intuitif.",
        role: "UI/UX Designer",
        platform: "Mobile Application",
        tools: "Figma, Heuristic Evaluation",
        prototype:
          "https://www.figma.com/proto/IPuvuPz1vy0BAlaVynkdYp/App-mobile-Zakat?page-id=0%3A1&node-id=159-218",
        intro:
          "Perancangan user interface aplikasi pembayaran zakat, infak, dan sedekah berbasis mobile dengan pendekatan teori Jakob's Law dan Cognitive Load untuk menciptakan pengalaman pengguna yang sederhana, intuitif, dan mudah digunakan.",
        sections: [
          {
            title: "Background",
            kind: "text",
            text: "Zakat, infak, dan sedekah merupakan amalan sosial dalam Islam yang berperan penting dalam mendukung kesejahteraan masyarakat. Seiring perkembangan teknologi, proses penyaluran ZIS mengalami transformasi digital melalui aplikasi. Namun, tidak semua aplikasi ZIS dirancang dengan mempertimbangkan kenyamanan dan kemudahan pengguna.",
          },
          {
            title: "Problem Statement",
            kind: "list",
            items: [
              "Tampilan aplikasi ZIS cenderung kompleks dan membingungkan",
              "User kesulitan memahami alur pembayaran",
              "Terlalu banyak informasi ditampilkan dalam satu layar",
              "Kurangnya konsistensi desain dengan aplikasi yang sudah familiar",
            ],
          },
          {
            title: "Objective",
            kind: "text",
            text: "Merancang antarmuka aplikasi ZIS yang sederhana, intuitif, dan mudah digunakan dengan menerapkan prinsip Jakob's Law dan Cognitive Load, sehingga user dapat menunaikan zakat, infak, dan sedekah secara efisien tanpa beban kognitif berlebih.",
          },
          {
            title: "Design Solution",
            kind: "list",
            items: [
              "Mengadopsi pola desain yang sudah familiar bagi user",
              "Menyederhanakan tampilan dan alur pembayaran",
              "Menampilkan informasi secara bertahap",
              "Menghilangkan elemen visual yang tidak relevan",
            ],
          },
          {
            title: "Core Features",
            kind: "features",
            items: [
              {
                title: "Pembayaran Zakat",
                desc: "Fitur pembayaran zakat mal dan zakat fitrah dengan alur yang jelas dan sederhana.",
              },
              {
                title: "Pembayaran Infak dan Sedekah",
                desc: "User dapat menyalurkan infak dan sedekah dengan pilihan nominal yang fleksibel.",
              },
              {
                title: "Kalkulator Zakat",
                desc: "Membantu user menghitung kewajiban zakat secara otomatis.",
              },
              {
                title: "Riwayat Transaksi",
                desc: "Menampilkan riwayat pembayaran zakat, infak, dan sedekah.",
              },
              {
                title: "Profil dan Pengaturan",
                desc: "Pengelolaan data user dan preferensi aplikasi.",
              },
            ],
          },
          {
            title: "UX Approach",
            kind: "pairs",
            items: [
              {
                label: "Jakob's Law",
                text: "Menggunakan pola navigasi dan layout yang menyerupai aplikasi pembayaran digital yang sudah dikenal user.",
              },
              {
                label: "Cognitive Load",
                text: "Mengurangi beban kognitif dengan penyederhanaan informasi dan minim distraksi visual.",
              },
            ],
          },
          {
            title: "Result & Evaluation",
            kind: "text",
            text: "Hasil evaluasi menunjukkan penerapan Jakob's Law memperoleh skor rata-rata 3,94 (kategori baik), sedangkan Cognitive Load memperoleh skor 4,25 (kategori sangat baik). Hal ini membuktikan bahwa desain mampu meningkatkan kenyamanan, efisiensi, dan keterlibatan pengguna.",
          },
        ],
      },
    },
    contact: {
      title: "Kontak",
      introBefore:
        "Ada tawaran kerja, proyek, atau sekadar mau menyapa? Kirim pesan lewat form di bawah, atau email langsung ke",
      labels: { name: "Nama", email: "Email", subject: "Subjek", message: "Pesan" },
      placeholders: {
        name: "Nama lengkap",
        email: "email@contoh.com",
        subject: "Tentang apa?",
        message: "Tulis pesan Anda di sini",
      },
      submit: "Kirim pesan",
      sending: "Mengirim...",
      success: "Terima kasih, pesan Anda telah terkirim.",
      error: "Maaf, terjadi kesalahan saat mengirim pesan.",
      errorCatch: "Gagal terkirim. Coba lagi nanti.",
    },
    footer: { email: "Email" },
  },

  en: {
    nav: {
      home: "Home",
      portfolio: "Portfolio",
      contact: "Contact",
      homeLabel: "Home",
    },
    ui: {
      themeDark: "Switch to dark theme",
      themeLight: "Switch to light theme",
      langGroup: "Choose language",
      mainNav: "Main navigation",
      back: "Back to portfolio",
      caseStudy: "Case study",
      prototype: "Figma prototype",
      viewAll: "View all work",
      role: "Role",
      platform: "Platform",
      tools: "Tools",
      designLink: "View design",
      certificate: "View certificate",
      repo: "GitHub repository",
      supervisor: "Supervisor",
      defended: "Defended",
      libraryRecord: "Library record",
      libraryNote:
        "The library keeps the full text behind a Gunadarma login. The links and QR codes above open the library record, not the file itself.",
    },
    hero: {
      kicker: "Portfolio · 2026",
      sub: "IT Support & IT Asset Management · Information Systems Graduate",
      specialties: "Helpdesk · Hardware & Software Troubleshooting · IT Inventory",
      contact: "Get in touch",
      cv: "Download CV",
    },
    idCard: {
      issuer: "Gunadarma University",
      issued: "Jakarta · 2026",
      qrCaption: "PDDIKTI",
      qrLabel: "Scan to open Rafly's PDDIKTI record",
      holder: "Rafly Fadriansyah Ramadhani",
      fields: [
        { label: "Programme", value: "Information Systems" },
        { label: "Years", value: "2022 — 2026" },
        { label: "Degree", value: "S.Kom" },
      ],
    },
    facts: [
      { label: "Location", value: "Jakarta, Indonesia" },
      { label: "Availability", value: "Open to full-time roles" },
      { label: "Focus", value: "IT support & IT asset management" },
    ],
    sections: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      education: "Education",
      publications: "Publications",
      organisations: "Organisations",
      certifications: "Certifications",
      projects: "Projects",
    },
    publications: [
      {
        qr: "skripsi",
        kind: "Undergraduate thesis (skripsi)",
        year: "2026",
        title:
          "Deteksi Masa Kedaluwarsa Produk Pangan Otomatis dengan Menggunakan OCR dan NLP",
        detail:
          "Reads expiry dates straight from a photo of the packaging: RF-DETR finds the label, EasyOCR reads the text, and NLP tidies it into data that can be tracked.",
        supervisor: "Prihandoko, S.Kom., MIT., Ph.D.",
        defended: "18 August 2026",
        href: "https://library.gunadarma.ac.id/repository/deteksi-masa-kedaluwarsa-produk-pangan-otomatis-dengan-menggunakan-ocr-dan-nlp-skripsi",
      },
      {
        qr: "ssm",
        kind: "Course paper (penulisan ilmiah)",
        year: "2025",
        title:
          "Pembuatan User Interface Aplikasi Pembayaran Zakat, Infaq, dan Sedekah dengan Menggunakan Pendekatan Teori Jakob's Law dan Cognitive Load",
        detail:
          "An interface design for a zakat, infaq and sedekah payment app, built around Jakob's Law and cognitive load, then tested with users.",
        supervisor: "Dina Agusten, ST, MMSI.",
        defended: "12 September 2025",
        href: "https://library.gunadarma.ac.id/repository/pembuatan-user-interface-aplikasi-pembayaran-zakat-infaq-dan-sedekah-dengan-menggunakan-pendekatan-teori-jakob-s-law-dan-cognitive-load-ssm",
      },
    ],
    about:
      "Information Systems graduate from Universitas Gunadarma with a 3.73 GPA. My time in IT asset management at PT Bank Sinarmas Tbk and IT support at the DKI Jakarta provincial government shaped how I work: careful with inventory data, comfortable troubleshooting hardware and software for users, and used to documenting every job to procedure. I also hold BNSP, Oracle Database, SQL Server and Fundamental DBMS certifications, so I am at home with data and databases. I am open to IT support, helpdesk, technical support and IT asset management roles.",
    skills: [
      {
        title: "IT support & operations",
        items: [
          "Hardware & software troubleshooting",
          "IT asset & inventory management",
          "Stock counts & data reconciliation",
          "Google Workspace",
        ],
      },
      {
        title: "Design & UI/UX",
        items: ["Figma", "Interactive prototyping", "Interface design", "Adobe Lightroom"],
      },
      { title: "Web", items: ["HTML", "CSS", "PHP", "Laravel"] },
      {
        title: "Databases",
        items: ["MySQL", "SQL Server", "Oracle Database", "Fundamental DBMS"],
      },
    ],
    experience: [
      {
        title: "IT Asset Management",
        org: "PT Bank Sinarmas Tbk",
        place: "Central Jakarta",
        period: "Sep 2026 — Dec 2026",
        type: "Internship",
        duration: "4 months",
        points: [
          "Managed and categorised unused IT assets and verified warehouse stock.",
          "Prepared equipment for disposal, including documentation and handover records in line with internal procedure.",
          "Reconciled large inventory datasets against physical stock counts using Google Workspace.",
        ],
      },
      {
        title: "IT Support Officer",
        org: "DKI Jakarta Provincial Government",
        place: "Jakarta City Hall",
        period: "Feb 2026 — May 2026",
        type: "Internship",
        duration: "4 months",
        points: [
          "Supported users in resolving basic hardware and software problems.",
          "Ran first-line troubleshooting on user devices and office systems.",
          "Helped with data entry and data processing for day-to-day operations.",
        ],
      },
    ],
    education: [
      {
        title: "Universitas Gunadarma",
        detail: "Information Systems · GPA 3.73",
        period: "2022 — 2026",
      },
      {
        title: "SMA Negeri 23 Jakarta",
        detail: "Social Sciences track",
        period: "2019 — 2022",
      },
    ],
    organisations: [
      {
        title: "Student Politics and Welfare Staff",
        detail: "Student Executive Board (BEM) FIKTI, Universitas Gunadarma",
        period: "2023 — 2024",
      },
      {
        title: "Media Staff",
        detail:
          "General Election (PEMIRA), Student Executive Board FIKTI, Universitas Gunadarma",
        period: "2024",
      },
      {
        title: "Chair, Student Representative Council",
        detail: "SMA Negeri 23 Jakarta",
        period: "2019 — 2020",
      },
    ],
    certifications: [
      {
        name: "Aptitude Test",
        detail: "Gunadarma University · Jun 2026",
        file: "/certifications/aptitude-test.pdf",
      },
      {
        name: "Application Implementation and Development",
        detail: "Gunadarma University · Jun 2026",
        file: "/certifications/application-implementation-and-development.pdf",
      },
      {
        name: "Application Development Design",
        detail: "Gunadarma University · Sep 2025",
        file: "/certifications/application-development-design.pdf",
      },
      {
        name: "SQL Server for Intermediate",
        detail: "Gunadarma University · Aug 2025",
        file: "/certifications/sql-server-for-intermediate.pdf",
      },
      {
        name: "Oracle for Intermediate",
        detail: "Gunadarma University · Feb 2025",
        file: "/certifications/oracle-for-intermediate.pdf",
      },
      {
        name: "SQL Server for Beginner",
        detail: "Gunadarma University · Aug 2024",
        file: "/certifications/sql-server-for-beginner.pdf",
      },
      {
        name: "JavaScript Programming Language Fundamental",
        detail: "Gunadarma University · Feb 2024",
        file: "/certifications/javascript-programming-language-fundamental.pdf",
      },
      {
        name: "Oracle for Beginner",
        detail: "Gunadarma University · Feb 2024",
        file: "/certifications/oracle-for-beginner.pdf",
      },
      {
        name: "FUNDAMENTAL ERP",
        detail: "Gunadarma University · Aug 2023",
        file: "/certifications/fundamental-erp.pdf",
      },
      {
        name: "FUNDAMENTAL DBMS",
        detail: "Gunadarma University · Feb 2023",
        file: "/certifications/fundamental-dbms.pdf",
      },
    ],
    projectList: [
      { key: "londry", to: "/portofolio/londry" },
      { key: "expiry", to: "/portofolio/expiry" },
      { key: "novagrade", to: "/portofolio/novagrade" },
      { key: "tokobunga", to: "/portofolio/tokobunga" },
      { key: "homeevent", to: "/portofolio/homeevent" },
      { key: "zakatinfak", to: "/portofolio/zakatinfak" },
    ],
    portfolio: {
      title: "Portfolio",
      intro:
        "A set of UI/UX and web development projects from my degree, from research and interface design through to implementation.",
      index: "Selected work",
    },
    projects: {
      novagrade: {
        name: "NovaGrade",
        year: "2026",
        type: "Certification Project · Web Application",
        tags: "Web Development · Information Systems",
        overview:
          "A school grade system: students check their own grades with their student ID, admins keep the master data, and teachers enter and validate grades.",
        role: "Developer",
        platform: "Web Application",
        tools: "Laravel 13, PHP, SQLite, Bootstrap 5",
        repo: "https://github.com/RaflyFadriansyahRamadhani/Novagrade",
        note: "The screens come from the app actually running, with the seeder data: one admin, two teachers, six students, and seventeen grade rows.",
        intro:
          "A Laravel web app for managing grades at a secondary school. The front page is open without a login: a student enters their student number and sees the grades their teacher has validated, with the final score and pass status. Behind it, admins keep the master data and the curriculum mapping, while teachers enter a whole class worth of grades and then validate them.",
        sections: [
          {
            title: "Background",
            kind: "text",
            text: "School grades usually move through a paper ledger and an Excel file per teacher. The recap is only merged at the end of term, and students learn their result by asking their homeroom teacher. NovaGrade puts those three jobs in one place: recording the grade components, computing the final score, and opening the validated result to students.",
          },
          {
            title: "Problem",
            kind: "list",
            items: [
              "Grade recaps are spread over many files and easy to mistype when merged",
              "Final scores are computed by hand, so two teachers can get different numbers",
              "Students cannot check their own grades without asking",
              "Class, teacher, student and subject data has no single source",
              "Grades that have not been validated risk reading as final to students",
            ],
          },
          {
            title: "Two Sides",
            kind: "features",
            items: [
              {
                title: "Public page",
                desc: "No login. A student enters their student number and sees assignments, midterm, final exam, the computed final score, and a pass or fail status for each subject. Only grades a teacher has validated appear, and an unknown number gets a clear message.",
              },
              {
                title: "Admin dashboard",
                desc: "Create, edit and delete classes, teachers, students and subjects, plus the curriculum mapping that assigns one teacher to each subject in each class. Admins also see the full grade recap, validate rows that are still pending, and delete a row that was entered wrongly.",
              },
              {
                title: "Teacher dashboard",
                desc: "A teacher sees their teaching assignments and the students in each class they hold, then enters grades for one class at a time in a single form: assignments, midterm, and final exam.",
              },
            ],
          },
          {
            title: "Grade Rules",
            kind: "pairs",
            items: [
              {
                label: "Final score",
                text: "30% assignments + 30% midterm + 40% final exam, to one decimal place.",
              },
              {
                label: "Pass mark",
                text: "A student passes when the final score is at least 70.",
              },
              {
                label: "Components",
                text: "Each one is limited to 0 to 100 by validation in the controller, so an out-of-range number is rejected before it reaches the database.",
              },
            ],
          },
          {
            title: "Data Structure",
            kind: "text",
            text: "The schema is normalised. The kelas_mapel table is the curriculum mapping: one subject in one class is taught by one teacher, and the class plus subject pair is unique so the same subject cannot be mapped twice into the same class. The grade table holds one row per student per mapping, unique on the student and mapping pair, so a duplicate grade cannot slip in even from two requests at once. The final score and status are not columns on the grade table: both are computed in the Nilai model from the assignment, midterm and final exam components, so there is no derived value that can drift from the numbers it came from.",
          },
          {
            title: "What I Cleaned Up",
            kind: "list",
            items: [
              "Migration file names and down() methods match the real table names, so migrate:rollback no longer errors",
              "Models use PSR-4 class names; the duplicate files that collided on a case-sensitive filesystem are gone",
              "Unique constraints on kelas_mapel (class, subject) and nilai (student, mapping)",
              "The final score and status columns were dropped from the grade table because they are derived from other columns",
              "The Vite and Tailwind scaffolding was removed since the views use Bootstrap from a CDN, so no npm install is needed",
            ],
          },
        ],
      },
      expiry: {
        name: "Expiry Date Detection",
        year: "2026",
        type: "Personal Project · Research",
        tags: "Computer Vision · OCR",
        overview:
          "A research notebook that reads the expiry date from a photo of a package: the date region is detected first, then thirteen preprocessing variants are OCR'd one by one.",
        role: "Researcher, Developer",
        platform: "Notebook (Google Colab)",
        tools: "Python, OpenCV, EasyOCR, Roboflow",
        repo: "https://github.com/RaflyFadriansyahRamadhani/expiry-date-detection",
        note: "It holds the notebook and six sample photos from the dataset; results are per image, with no overall accuracy figure yet.",
        intro:
          "Expiry dates on packaging are rarely printed cleanly. They are usually dot-matrix, low contrast, glossy on plastic or metal, and printed across a curved surface. This notebook tries to read that date from an ordinary photo and decide its status: expired, expiring soon, or still safe.",
        sections: [
          {
            title: "Background",
            kind: "text",
            text: "Reading one date from a photo sounds like ordinary OCR until the photo is actually taken: dot-matrix print merges together, shop lighting reflects off the can, and the date curves with the packaging. A single OCR pass almost always fails, so the approach is layered.",
          },
          {
            title: "Problem",
            kind: "list",
            items: [
              "Dot-matrix printing makes letters and digits merge",
              "Cans and plastic reflect light, so contrast keeps changing",
              "The date curves across the surface of the package",
              "Date formats are mixed: Indonesian or English month names, and numeric forms like dd/mm/yy",
            ],
          },
          {
            title: "How It Works",
            kind: "ordered",
            items: [
              "The photo goes to a Roboflow object-detection workflow to get a box around the date.",
              "The region is cropped, widened, padded with white, and normalised to roughly 800 px wide.",
              "Thirteen preprocessing variants are built from that crop: CLAHE and Otsu, erode to merge dot-matrix, blur, adaptive threshold on the LAB channels, tophat, unsharp masking, and others.",
              "Each variant is read with EasyOCR in English and Indonesian.",
              "The OCR text is cleaned with regexes, matched against month names with a typo tolerance, and against numeric patterns like dd/mm/yy.",
              "The most plausible date is compared with today, producing Expired, Expiring Soon, or Safe.",
              "One row per image goes into a CSV, plus debug images for each stage.",
            ],
          },
          {
            title: "Results",
            kind: "text",
            text: "On real package photos the pipeline read dates such as 31 JUL 2026, 16 APR 2027, 18-05-2027, 06-05-2027 and 02-02-2027 correctly. The failures are recorded too: one photo was read as 01-05-2027 from the text 18.05-2027, and one photo ended as unreadable after all thirteen variants.",
          },
          {
            title: "Limits",
            kind: "list",
            items: [
              "No evaluation set and no accuracy figure; results are reported per image",
              "One image takes 24 to 78 seconds because the thirteen variants run in sequence",
              "The detection step depends on the Roboflow API",
              "Still a research notebook, not an application",
            ],
          },
        ],
      },
      londry: {
        name: "Londry Janjiw",
        year: "2026",
        type: "Personal Project · Web Application",
        tags: "Web Development · UI/UX",
        overview:
          "Laundry management app: records incoming orders, moves each order through its status, and lets customers track their own order.",
        role: "Developer",
        platform: "Web Application",
        tools: "Next.js, TypeScript, Tailwind CSS, Firebase",
        prototype: "https://github.com/RaflyFadriansyahRamadhani/Londry-Janjiw",
        prototypeLabel: "GitHub repository",
        linkLabel: "View repository",
        intro:
          "A web app for a laundry business. Orders are recorded in a form, stored in Cloud Firestore, and move from In Progress to Done. Customers can check their own order with an order ID or phone number, without an account.",
        sections: [
          {
            title: "Background",
            kind: "text",
            text: "A daily laundry business usually records orders in a notebook: customer name, service type, drop-off date, and price. Those notes get lost and are hard to check when a customer asks. Londry Janjiw is the digital version of that notebook, and a place where customers can see their own order status.",
          },
          {
            title: "Problem",
            kind: "list",
            items: [
              "Orders live in a notebook and are easy to lose or misread",
              "Customers have to visit or call to ask about their laundry",
              "The owner has no quick summary of daily revenue",
              "Order status is not consistent between staff",
            ],
          },
          {
            title: "Solution",
            kind: "text",
            text: "One app with two sides: a public page for customers and a dashboard for staff. Orders come in through a form and land straight in the list, status changes with one click, and the dashboard shows order and revenue summaries. Customers track their order on the tracking page.",
          },
          {
            title: "Core Features",
            kind: "features",
            items: [
              {
                title: "Order form",
                desc: "Name, phone number, service type, and price in one form; the drop-off date fills itself in.",
              },
              {
                title: "Order dashboard",
                desc: "Total orders, completed, in progress, and revenue across four compact cards.",
              },
              {
                title: "Status and delete",
                desc: "One click marks an order Done and fills the pick-up date; a wrong order can be removed.",
              },
              {
                title: "Order tracking",
                desc: "Search by order ID or phone number, with no account and no login.",
              },
              {
                title: "Admin login",
                desc: "The admin page and dashboard sit behind Firebase Authentication; without a session the dashboard will not open.",
              },
              {
                title: "Light and dark theme",
                desc: "The theme choice is remembered in the browser, and the dashboard stays legible in both.",
              },
            ],
          },
          {
            title: "Technical Notes",
            kind: "pairs",
            items: [
              {
                label: "Stack",
                text: "Next.js App Router, TypeScript, and Tailwind CSS for the interface.",
              },
              {
                label: "Data",
                text: "Cloud Firestore for orders, with a single Firebase module that reads its config from environment variables.",
              },
              {
                label: "Auth",
                text: "Firebase Authentication for the admin login. The demo build uses one sample account whose credentials are shown on the login page.",
              },
              {
                label: "Code quality",
                text: "A clean production build and TypeScript check; dependencies trimmed and unused files removed.",
              },
            ],
          },
          {
            title: "Status",
            kind: "text",
            text: "The repository holds a demo build that runs without a database. Its price list is sample data, not the real tariff, and demo mode writes nothing to Firestore.",
          },
        ],
      },
      homeevent: {
        name: "Home Event",
        year: "2024",
        type: "Academic Project",
        tags: "UI/UX · Web Development",
        overview:
          "A web platform that helps organisers publish and promote events, with short articles and news so people can find nearby, relevant events in one place.",
        role: "UI/UX Designer, Web Developer",
        platform: "Web Application",
        tools: "Figma, Laravel, MySQL",
        prototype:
          "https://www.figma.com/proto/GowtNzw6fpkx3dHAS5UEYP/PBW-Home-Event--Copy-?page-id=0%3A1&node-id=66-296",
        repo: "https://github.com/RaflyFadriansyahRamadhani/HomeEvent",
        note: "The code in the repository is a rebuild from the Figma design; the original code is gone.",
        intro:
          "A web platform for publishing and promoting events, with short articles and news so people can find nearby, relevant events without hunting across several sites.",
        sections: [
          {
            title: "Problem Statement",
            kind: "list",
            items: [
              "Event information is scattered across many platforms",
              "Finding events near you is hard",
              "Community and small-scale events get little exposure",
              "People have to open several sources for one event",
            ],
          },
          {
            title: "Solution",
            kind: "text",
            text: "Home Event is built as a single platform that brings event listings, articles and short news into one system. Visitors can find an event, read the supporting information and get the context they need before they go.",
          },
          {
            title: "Core Features",
            kind: "features",
            items: [
              {
                title: "Event listing",
                desc: "Events listed with the essentials: title, date, location and category.",
              },
              {
                title: "Search and categories",
                desc: "Search and filters that help people find the events that matter to them.",
              },
              {
                title: "Event detail page",
                desc: "A full page with the description, time, location and organiser details.",
              },
              {
                title: "Articles and news",
                desc: "Short articles and news around events to build awareness and engagement.",
              },
              {
                title: "Event publishing",
                desc: "Organisers can publish events and reach a wider audience.",
              },
            ],
          },
          {
            title: "User Flow",
            kind: "ordered",
            items: [
              "Open Home Event",
              "Browse events or articles on the homepage",
              "Search or pick a category",
              "Open an event detail page",
              "Get the full information about the event",
            ],
          },
          {
            title: "UX Considerations",
            kind: "list",
            items: [
              "Layout follows the patterns people expect from event sites",
              "Information is revealed in stages to keep cognitive load down",
              "Visual hierarchy puts title, date and location first",
              "Consistent design across events and articles",
            ],
          },
          {
            title: "Result & Impact",
            kind: "text",
            text: "Home Event helps people find events faster, gives community events more exposure, and keeps event information and news in one platform that is easy to use.",
          },
        ],
      },
      tokobunga: {
        name: "Flower Shop Website",
        year: "2024",
        type: "Academic Project",
        tags: "UI/UX · Database Systems",
        overview:
          "An interface design for a flower shop website focused on easy product browsing and clear product information.",
        role: "UI/UX Designer",
        platform: "Web Application",
        tools: "Figma",
        prototype:
          "https://www.figma.com/proto/hrjijnIJpFQMB2ygiy4mL7/Tugas-SBD?page-id=0%3A1&node-id=65-33",
        intro:
          "An interface design for a flower shop website built around easy browsing and a simple purchase flow, borrowing online-shop patterns and adding delivery information for buyers who cannot visit the shop.",
        sections: [
          {
            title: "Background",
            kind: "text",
            text: "Flowers are often bought at short notice: a gift, an occasion, an apology. Not every flower shop has a digital storefront that lets customers see the products, check the price and order quickly.",
          },
          {
            title: "Problem Statement",
            kind: "list",
            items: [
              "Buyers have to visit the shop or ask about each item over chat",
              "Products are hard to browse visually",
              "There is no tidy product listing like an online shop",
              "Ordering is inconvenient",
            ],
          },
          {
            title: "Solution",
            kind: "text",
            text: "The site borrows the patterns of an online shop so it feels familiar. Products are presented visually and simply, with the information a buyer needs to choose without second-guessing.",
          },
          {
            title: "Core Features",
            kind: "features",
            items: [
              {
                title: "Product listing",
                desc: "Flower products shown as cards with photo, name and price.",
              },
              {
                title: "Product detail",
                desc: "A detail page with a short description, price and the extra information a buyer needs.",
              },
              {
                title: "Categories and explore",
                desc: "Grouped products so buyers can find the right flowers for the occasion.",
              },
              {
                title: "Delivery information",
                desc: "Delivery details for buyers who cannot come to the shop in person.",
              },
              {
                title: "Simple checkout flow",
                desc: "A short ordering flow that is easy to follow.",
              },
            ],
          },
          {
            title: "User Flow",
            kind: "ordered",
            items: [
              "Open the flower shop website",
              "Browse the product list or pick a category",
              "Open a product detail page",
              "Place the order",
              "The flowers are prepared and delivered",
            ],
          },
          {
            title: "Design Consideration",
            kind: "list",
            items: [
              "Modelled on online-shop patterns so it feels familiar",
              "Product photography leads the page",
              "Minimal copy so decisions are quick",
              "Simple, accessible navigation",
            ],
          },
          {
            title: "Result",
            kind: "text",
            text: "With this design, buyers can see the products, understand the price and order without friction. The site helps the shop reach more customers and makes buying more comfortable.",
          },
        ],
      },
      zakatinfak: {
        name: "Zakat, Infaq and Sadaqah App",
        year: "2025",
        type: "Academic Project · Research",
        tags: "UI/UX · Academic Research",
        overview:
          "A mobile app interface for zakat, infaq and sadaqah, designed with Jakob's Law and Cognitive Load theory for a simple, intuitive experience.",
        role: "UI/UX Designer",
        platform: "Mobile Application",
        tools: "Figma, Heuristic Evaluation",
        prototype:
          "https://www.figma.com/proto/IPuvuPz1vy0BAlaVynkdYp/App-mobile-Zakat?page-id=0%3A1&node-id=159-218",
        intro:
          "A mobile interface for a zakat, infaq and sadaqah (ZIS) payment app, designed with Jakob's Law and Cognitive Load theory to make giving simple, intuitive and easy to use.",
        sections: [
          {
            title: "Background",
            kind: "text",
            text: "Zakat, infaq and sadaqah are social practices in Islam that support community welfare. As giving has moved to apps, not every ZIS app has been designed with the user's comfort and ease in mind.",
          },
          {
            title: "Problem Statement",
            kind: "list",
            items: [
              "ZIS apps tend to be complex and confusing",
              "Users struggle to follow the payment flow",
              "Too much information on a single screen",
              "Inconsistent with the apps people already know",
            ],
          },
          {
            title: "Objective",
            kind: "text",
            text: "Design a ZIS app interface that is simple, intuitive and easy to use by applying Jakob's Law and Cognitive Load theory, so users can fulfil their zakat, infaq and sadaqah efficiently without extra cognitive burden.",
          },
          {
            title: "Design Solution",
            kind: "list",
            items: [
              "Adopt patterns users already know",
              "Simplify the interface and the payment flow",
              "Reveal information in stages",
              "Remove irrelevant visual elements",
            ],
          },
          {
            title: "Core Features",
            kind: "features",
            items: [
              {
                title: "Zakat payment",
                desc: "Zakat mal and zakat fitrah payments with a clear, simple flow.",
              },
              {
                title: "Infaq and sadaqah",
                desc: "Give infaq and sadaqah with flexible amounts.",
              },
              {
                title: "Zakat calculator",
                desc: "Works out the zakat owed automatically.",
              },
              {
                title: "Transaction history",
                desc: "A record of zakat, infaq and sadaqah payments.",
              },
              {
                title: "Profile and settings",
                desc: "Manage account details and app preferences.",
              },
            ],
          },
          {
            title: "UX Approach",
            kind: "pairs",
            items: [
              {
                label: "Jakob's Law",
                text: "Navigation and layout follow the digital payment apps people already use.",
              },
              {
                label: "Cognitive Load",
                text: "Less information per screen and fewer visual distractions.",
              },
            ],
          },
          {
            title: "Result & Evaluation",
            kind: "text",
            text: "Evaluation scored Jakob's Law at 3.94 on average (good) and Cognitive Load at 4.25 (very good), showing the design improved comfort, efficiency and engagement.",
          },
        ],
      },
    },
    contact: {
      title: "Contact",
      introBefore:
        "Have a role, a project, or just want to say hello? Send a message below, or email me directly at",
      labels: { name: "Name", email: "Email", subject: "Subject", message: "Message" },
      placeholders: {
        name: "Full name",
        email: "email@example.com",
        subject: "What is it about?",
        message: "Write your message here",
      },
      submit: "Send message",
      sending: "Sending...",
      success: "Thanks, your message has been sent.",
      error: "Sorry, something went wrong while sending.",
      errorCatch: "Could not send. Please try again later.",
    },
    footer: { email: "Email" },
  },
};

export const languages = [
  { code: "id", short: "ID", label: "Indonesia" },
  { code: "en", short: "EN", label: "English" },
];
