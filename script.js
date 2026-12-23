/* ============================================================
   PSA — Perizinan & Solusi Administrasi
   Logika halaman:
   1) Dwibahasa Indonesia / Inggris (data-i18n)
   2) Accordion FAQ
   3) Menu mobile + efek navbar saat scroll
   4) Animasi muncul saat scroll (IntersectionObserver)
   5) Formulir konsultasi -> WhatsApp
   6) Animasi AOS (Animate On Scroll) untuk elemen ber-atribut data-aos
   ============================================================ */
(function () {
  'use strict';

  // Nomor WhatsApp resmi PSA (format internasional, tanpa "+")
  const BRAND_WA = '62811812303';
  const STORAGE_KEY = 'psa-lang';
  const WA_BASE = 'https://wa.me/' + BRAND_WA;

  /* ============================================================
     KAMUS TERJEMAHAN (flat key)
     ============================================================ */
  const translations = {

    /* ---------------- BAHASA INDONESIA ---------------- */
    id: {
      'meta.title': 'PSA — PT. Pancaran Sinar Abadi | Perizinan TKA & Paspor',
      'meta.description': 'PT. Pancaran Sinar Abadi (PSA) melayani pengurusan dokumen legalitas perusahaan dan keimigrasian tenaga kerja asing sejak 1995 — RPTKA, Pra-IMTA & IMTA, visa, KITAS, paspor, hingga pendirian PT/PT PMA dan legalisasi dokumen.',

      // Aksesibilitas
      'a11y.skip': 'Langsung ke konten utama',

      // Navigasi
      'nav.tagline': 'Perizinan & Paspor',
      'nav.about': 'Tentang Kami',
      'nav.services': 'Layanan',
      'nav.process': 'Alur Kerja',
      'nav.faq': 'FAQ',
      'nav.contact': 'Kontak',
      'nav.cta': 'Konsultasi',
      'nav.mainAria': 'Navigasi utama',
      'nav.mobileAria': 'Navigasi seluler',
      'nav.langAria': 'Pilih bahasa',
      'nav.menuToggleAria': 'Buka atau tutup menu navigasi',

      // Hero
      'hero.badge': 'Perizinan & Keimigrasian Sejak 1995',
      'hero.title1': 'Solusi',
      'hero.titleHighlight': 'Perizinan TKA & Paspor',
      'hero.title2': 'yang Cepat, Tepat, dan Terpercaya',
      'hero.desc': 'PT. Pancaran Sinar Abadi (PSA) menyediakan jasa pengurusan dan pembuatan dokumen legalitas perusahaan maupun tenaga kerja asing sejak 1995 — mulai dari RPTKA, Pra-IMTA & IMTA, visa, KITAS, paspor, hingga pendirian PT/PT PMA.',
      'hero.ctaPrimary': 'Konsultasi via WhatsApp',
      'hero.ctaSecondary': 'Lihat Layanan',
      'hero.trust1': 'Berdiri sejak 1995',
      'hero.trust2': 'Prosedur cepat, tepat & efisien',
      'hero.trust3': 'Konsultan profesional & terpercaya',
      'hero.cardTitle': 'Layanan yang Kami Tangani',
      'hero.cardSub': 'Satu pintu untuk kebutuhan dokumen legalitas perusahaan dan keimigrasian tenaga kerja asing.',
      'hero.cardItem1': 'RPTKA, Pra-IMTA & IMTA, Visa',
      'hero.cardItem2': 'KITAS Kerja, KITAP & KITAS Keluarga',
      'hero.cardItem3': 'Paspor Baru, Perpanjangan & E-Paspor',
      'hero.cardItem4': 'Pendirian PT Lokal / PT PMA & OSS/NIB',
      'hero.cardNote': 'Ditangani konsultan yang profesional, handal, dan terpercaya.',

      // Tentang kami
      'about.eyebrow': 'Tentang Kami',
      'about.title': 'PT. Pancaran Sinar Abadi — Mitra Perizinan & Administrasi Bisnis Anda',
      'about.p1': 'PT. Pancaran Sinar Abadi (PSA) didirikan pada tahun 1995 dan dikenal luas karena konsistensinya melayani klien dengan baik — mulai dari perusahaan, lembaga, instansi, hingga perorangan.',
      'about.p2': 'Dengan pengalaman tersebut, kami ahli dalam pengurusan dokumen keimigrasian serta pembuatan izin bagi usaha baru maupun pembukaan cabang di Indonesia, termasuk kebutuhan imigrasi bagi ekspatriat dan perusahaan di wilayah Indonesia.',
      'about.point1': 'Berbadan hukum PT, melayani klien sejak 1995',
      'about.point2': 'Konsultan profesional, handal, dan terpercaya',
      'about.point3': 'Mengurus seluruh kebutuhan dokumen Anda hingga selesai',
      'about.point4': 'Melayani perusahaan, lembaga, instansi, maupun perorangan',
      'about.stat1Num': '1995',
      'about.stat1Label': 'Berdiri Sejak',
      'about.stat2Num': '31+',
      'about.stat2Label': 'Tahun Pengalaman',
      'about.stat3Num': '6+',
      'about.stat3Label': 'Jenis Layanan Ditangani',
      'about.stat4Num': 'Jakarta',
      'about.stat4Label': 'Berbasis di Jakarta Selatan',
      'about.visionLabel': 'Visi Kami',
      'about.visionText': 'Menjadi mitra perizinan dan solusi administrasi yang paling dipercaya di Indonesia — profesional, responsif, dan berorientasi pada kepastian hasil bagi setiap klien.',
      'about.missionLabel': 'Misi Kami',
      'about.mission1': 'Memberikan pelayanan prima yang profesional, cepat, tepat, dan efisien sesuai ketentuan yang berlaku.',
      'about.mission2': 'Menjaga keamanan dan kerahasiaan seluruh dokumen klien.',
      'about.mission3': 'Memberikan harga yang kompetitif dengan proses yang transparan.',
      'about.mission4': 'Terus mengembangkan kompetensi konsultan dan jaringan kerja agar kebutuhan klien tertangani hingga selesai.',

      // Keunggulan
      'adv.eyebrow': 'Keunggulan Kami',
      'adv.title': 'Kenapa Memilih PSA?',
      'adv.sub': 'Sejak 1995 kami berkomitmen memberikan pelayanan prima — profesional, cepat, efisien, dan terpercaya.',
      'adv1.title': 'Konsultan Profesional & Terpercaya',
      'adv1.desc': 'Setiap permohonan ditangani oleh konsultan yang profesional, handal, dan terpercaya.',
      'adv2.title': 'Prosedur Cepat, Tepat & Efisien',
      'adv2.desc': 'Prosedur pengurusan yang cepat, tepat, dan efisien sesuai ketentuan yang berlaku.',
      'adv3.title': 'Harga Kompetitif',
      'adv3.desc': 'Kami memberikan harga yang kompetitif untuk setiap layanan pengurusan dokumen.',
      'adv4.title': 'Keamanan Dokumen Terjamin',
      'adv4.desc': 'Jaminan keamanan dokumen perusahaan maupun pribadi Anda.',
      'adv5.title': 'Keaslian Dokumen 100%',
      'adv5.desc': 'Jaminan 100% keaslian dokumen yang kami urus.',
      'adv6.title': 'Pengalaman Sejak 1995',
      'adv6.desc': 'Melayani perusahaan, lembaga, instansi, maupun perorangan sejak tahun 1995.',

      // Layanan
      'services.eyebrow': 'Layanan Kami',
      'services.title': 'Pengurusan Dokumen Legalitas Perusahaan & Tenaga Kerja Asing',
      'services.sub': 'Meliputi dokumen legalitas perusahaan, izin tenaga kerja asing, visa, KITAS, hingga paspor.',
      'services.cta': 'Konsultasi layanan ini',

      'services.tka.tag': 'Tenaga Kerja Asing',
      'services.tka.title': 'Konsultan Perizinan Tenaga Kerja Asing',
      'services.tka.desc': 'Pendampingan bagi perusahaan yang mempekerjakan tenaga kerja asing — dari perencanaan dokumen hingga izin siap digunakan.',
      'services.tka.item1Title': 'RPTKA (Rencana Penggunaan Tenaga Kerja Asing)',
      'services.tka.item1Desc': 'Penyusunan dan pengajuan RPTKA baru, perpanjangan, serta perubahan jabatan atau lokasi kerja.',
      'services.tka.item2Title': 'Pra-IMTA & IMTA',
      'services.tka.item2Desc': 'Pengurusan Pra-IMTA dan IMTA beserta notifikasi tenaga kerja asing sesuai ketentuan yang berlaku, termasuk perhitungan DLU.',
      'services.tka.item3Title': 'KITAS Kerja (Kartu Izin Tinggal Terbatas)',
      'services.tka.item3Desc': 'Pengurusan KITAS kerja (ITAS) mulai dari pengajuan, perpanjangan, hingga perubahan sponsor dan E-KITAS.',
      'services.tka.item4Title': 'KITAP',
      'services.tka.item4Desc': 'Pengurusan KITAP untuk para pemimpin puncak dan WNA yang telah memenuhi masa tinggal tertentu.',
      'services.tka.item5Title': 'Visa Bisnis & Kunjungan',
      'services.tka.item5Desc': 'Single Entry & Multiple Entry Business Visa, serta visa kunjungan untuk keperluan survei usaha atau rapat korporat.',

      'services.passport.tag': 'Paspor',
      'services.passport.title': 'Pembuatan & Pengurusan Paspor',
      'services.passport.desc': 'Layanan pengurusan paspor untuk keperluan bisnis, sekolah, liburan, hingga penempatan kerja ke luar negeri dengan proses yang rapi.',
      'services.passport.item1Title': 'Paspor Baru',
      'services.passport.item1Desc': 'Pengajuan paspor pertama kali termasuk bantuan pengisian formulir dan pendampingan pemeriksaan berkas.',
      'services.passport.item2Title': 'Perpanjangan Paspor',
      'services.passport.item2Desc': 'Perpanjangan paspor yang habis masa berlaku dengan penjadwalan dan persiapan dokumen yang teratur.',
      'services.passport.item3Title': 'Perubahan Data',
      'services.passport.item3Desc': 'Perubahan data seperti nama, tanggal lahir, atau data keluarga sesuai dokumen resmi terbaru.',
      'services.passport.item4Title': 'Paspor Elektronik (E-Paspor)',
      'services.passport.item4Desc': 'Pengurusan E-Paspor dengan chip data biometrik untuk keamanan dokumen yang lebih tinggi.',
      'services.passport.item5Title': 'Layanan Percepatan',
      'services.passport.item5Desc': 'Pengurusan cepat untuk kebutuhan mendesak, dengan pendampingan dokumen hingga paspor diterima.',

      'services.biz.tag': 'Layanan Pendukung',
      'services.biz.title': 'Pendukung Bisnis & Administrasi',
      'services.biz.desc': 'Langkah awal untuk perusahaan lokal maupun asing, lengkap dengan legalisasi dokumen dan izin keluarga.',
      'services.biz.item1Title': 'Pendirian PT Lokal & PT PMA',
      'services.biz.item1Desc': 'Pendirian badan usaha, akta notaris, SK Kemenkumham, hingga NPWP dan pembukaan rekening perusahaan.',
      'services.biz.item2Title': 'Izin Usaha & Sertifikasi (OSS/NIB)',
      'services.biz.item2Desc': 'Pendaftaran OSS, penerbitan NIB, serta pengurusan izin dan sertifikasi sektor sesuai KBLI perusahaan.',
      'services.biz.item3Title': 'Legalisasi Dokumen',
      'services.biz.item3Desc': 'Legalisasi Kemenkumham, Kemenlu, dan kedutaan negara tujuan untuk dokumen yang digunakan di luar negeri.',
      'services.biz.item4Title': 'Visa Keluarga (KITAS Keluarga)',
      'services.biz.item4Desc': 'Pengurusan KITAS istri/anak, visa keluarga, dan perpanjangan izin tinggal yang menyertai karyawan asing.',
      'services.biz.item5Title': 'Izin Perusahaan Konstruksi Asing',
      'services.biz.item5Desc': 'Pengurusan perizinan bagi perusahaan konstruksi asing yang akan beroperasi di Indonesia.',

      // Alur kerja
      'process.eyebrow': 'Alur Kerja',
      'process.title': 'Empat Langkah Mudah Menuju Izin Anda',
      'process.sub': 'Alur yang jelas dan terukur — Anda selalu tahu dokumen berada di tahap mana.',
      'process.step1Title': 'Konsultasi & Analisis Kebutuhan',
      'process.step1Desc': 'Kami mendengarkan kebutuhan Anda, memeriksa status izin saat ini, lalu menentukan jalur pengajuan beserta perkiraan waktu dan biaya.',
      'process.step2Title': 'Pengumpulan & Verifikasi Dokumen',
      'process.step2Desc': 'Kami mengirim checklist dokumen yang diperlukan, lalu memeriksa kelengkapan dan keabsahannya sebelum diajukan ke instansi.',
      'process.step3Title': 'Pengurusan & Pemantauan',
      'process.step3Desc': 'Tim kami mengajukan permohonan, memantau proses di instansi terkait, dan menginformasikan setiap perkembangan kepada Anda.',
      'process.step4Title': 'Izin Terbit & Serah Terima',
      'process.step4Desc': 'Dokumen atau izin yang telah terbit diserahkan beserta panduan perpanjangan agar Anda siap menghadapi tenggat berikutnya.',

      // FAQ
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Pertanyaan yang Sering Diajukan',
      'faq.sub': 'Belum menemukan jawaban yang Anda cari? Tim kami siap membantu melalui WhatsApp.',
      'faq.cta': 'Tanya Langsung via WhatsApp',
      'faq.q1': 'Berapa lama proses pengurusan RPTKA dan KITAS kerja?',
      'faq.a1': 'Waktu penyelesaian bergantung pada jenis izin dan kelengkapan dokumen. Setelah konsultasi awal, kami sampaikan perkiraan waktu sesuai jenis layanan yang Anda butuhkan.',
      'faq.q2': 'Dokumen apa saja yang diperlukan untuk pengajuan RPTKA?',
      'faq.a2': 'Data yang umumnya diperlukan meliputi data perusahaan, data calon tenaga kerja asing, dan data penanggung jawab tenaga kerja asing. Daftar dokumen lengkap kami kirimkan sesuai jenis izin yang diajukan.',
      'faq.q3': 'Apakah bisa diurus jika perusahaan saya belum memiliki NIB?',
      'faq.a3': 'Bisa. Sebagai bagian dari layanan pendukung, kami dapat membantu pendirian badan usaha, pendaftaran OSS, serta penerbitan NIB terlebih dahulu sebelum melangkah ke perizinan tenaga kerja asing.',
      'faq.q4': 'Berapa biaya jasanya?',
      'faq.a4': 'Biaya layanan kami kompetitif dan disesuaikan dengan jenis izin serta jumlah tenaga kerja. Rincian biaya kami sampaikan setelah konsultasi dan sebelum pekerjaan dimulai.',
      'faq.q5': 'Apakah melayani klien di luar Jakarta?',
      'faq.a5': 'Ya. Kami melayani perusahaan, lembaga, instansi, maupun perorangan di wilayah Indonesia, termasuk pembukaan cabang di berbagai daerah. Komunikasi dapat dilakukan melalui telepon dan email.',
      'faq.q6': 'Apa perbedaan IMTA dan Notifikasi?',
      'faq.a6': 'IMTA adalah istilah lama untuk izin mempekerjakan tenaga kerja asing, yang kini digantikan mekanisme notifikasi kepada Kementerian Ketenagakerjaan. Kami membantu proses notifikasi sesuai regulasi yang berlaku saat ini.',
      'faq.q7': 'Apakah paspor bisa dipercepat untuk keperluan mendesak?',
      'faq.a7': 'Ya. Untuk kebutuhan mendesak seperti keberangkatan bisnis atau sekolah, kami menyediakan layanan percepatan dengan penjadwalan prioritas dan pendampingan langsung. Waktu penyelesaian bergantung pada kuota dan kebijakan kantor imigrasi setempat.',
      'faq.q8': 'Bagaimana proses legalisasi dokumen agar bisa digunakan di luar negeri?',
      'faq.a8': 'Dokumen yang akan digunakan di luar negeri umumnya melalui legalisasi Kemenkumham, Kemenlu, dan kedutaan negara tujuan. Kami memeriksa kebutuhan dokumen Anda dan mengurus seluruh tahapannya.',

      // Kontak & formulir
      'contact.eyebrow': 'Hubungi Kami',
      'contact.title': 'Siap Memulai? Hubungi Tim Kami',
      'contact.sub': 'Ceritakan kebutuhan Anda, tim kami akan segera menghubungi Anda kembali.',
      'contact.infoTitle': 'Informasi Kontak',
      'contact.mapTitle': 'Lokasi Kantor Kami',
      'contact.mapLink': 'Buka di Google Maps',
      'contact.addrLabel': 'Kantor Kami',
      'contact.addrValue': 'Graha Erdalina Jl. K.H. Abdullah Syafei, Nomor 25 C-D – Tebet, Jakarta Selatan 12840',
      'contact.phoneLabel': 'Telepon / WhatsApp',
      'contact.emailLabel': 'Email',
      'contact.hoursLabel': 'Jam Operasional',
      'contact.hoursValue': 'Senin – Jumat, 08.30 – 17.00 WIB',
      'contact.waBtn': 'Chat Langsung via WhatsApp',
      'contact.formTitle': 'Formulir Konsultasi',
      'contact.formSub': 'Isi data singkat berikut, lalu Anda akan diarahkan ke WhatsApp dengan pesan yang sudah terisi otomatis.',
      'contact.formName': 'Nama Lengkap',
      'contact.formNamePh': 'Contoh: Budi Santoso',
      'contact.formPhone': 'Nomor WhatsApp',
      'contact.formPhonePh': 'Contoh: 0812 3456 7890',
      'contact.formEmail': 'Email (opsional)',
      'contact.formEmailPh': 'nama@perusahaan.com',
      'contact.formService': 'Layanan yang Dibutuhkan',
      'contact.formServicePh': 'Pilih layanan',
      'contact.formOther': 'Lainnya / Belum yakin',
      'contact.formMessage': 'Pesan',
      'contact.formMessagePh': 'Ceritakan kebutuhan Anda, misalnya jumlah tenaga kerja asing atau tenggat waktu yang diharapkan.',
      'contact.formSubmit': 'Kirim via WhatsApp',
      'contact.formNote': 'Kami tidak pernah membagikan data Anda kepada pihak ketiga.',
      'contact.floatWaAria': 'Hubungi kami melalui WhatsApp',
      'contact.errRequired': 'Mohon lengkapi nama, nomor WhatsApp, dan pesan Anda sebelum mengirim.',
      'contact.errEmail': 'Format email belum benar. Contoh: nama@perusahaan.com',
      'contact.waGeneral': 'Halo PSA (PT. Pancaran Sinar Abadi), saya ingin berkonsultasi mengenai perizinan tenaga kerja asing dan pengurusan paspor.',
      'contact.waService': 'Halo PSA (PT. Pancaran Sinar Abadi), saya ingin berkonsultasi mengenai layanan "{service}". Terima kasih.',
      'contact.waFormIntro': 'Halo PSA (PT. Pancaran Sinar Abadi), saya ingin berkonsultasi. Berikut data saya:',
      'contact.lblName': 'Nama',
      'contact.lblPhone': 'No. WhatsApp',
      'contact.lblEmail': 'Email',
      'contact.lblService': 'Layanan',
      'contact.lblMessage': 'Pesan',

      // Footer
      'footer.desc': 'Sejak tahun 1995, PT. Pancaran Sinar Abadi (PSA) melayani pendirian perusahaan asing dan pengurusan dokumen tenaga kerja asing bagi perusahaan, lembaga, maupun perorangan. Kami ahli dalam bidang dokumen keimigrasian dan perizinan usaha baru maupun pembukaan cabang di Indonesia.',
      'footer.quickTitle': 'Tautan Cepat',
      'footer.servicesTitle': 'Layanan',
      'footer.servicesItem1': 'Perizinan TKA (RPTKA, Pra-IMTA & IMTA, KITAS)',
      'footer.servicesItem2': 'Pengurusan Paspor & E-Paspor',
      'footer.servicesItem3': 'Pendirian PT / PT PMA & Perizinan Usaha',
      'footer.servicesItem4': 'Dokumen Legalitas Perusahaan',
      'footer.contactTitle': 'Hubungi Kami',
      'footer.rights': 'Seluruh hak cipta dilindungi.',
      'footer.backToTop': 'Kembali ke atas',
    },

    /* ---------------- ENGLISH ---------------- */
    en: {
      'meta.title': 'PSA — PT. Pancaran Sinar Abadi | Work Permits & Passports',
      'meta.description': 'PT. Pancaran Sinar Abadi (PSA) has handled corporate legal documents and foreign worker immigration permits since 1995 — RPTKA, Pre-IMTA & IMTA, visas, KITAS, passports, PT/PT PMA establishment, and document legalization.',

      // Accessibility
      'a11y.skip': 'Skip to main content',

      // Navigation
      'nav.tagline': 'Permits & Passports',
      'nav.about': 'About Us',
      'nav.services': 'Services',
      'nav.process': 'How It Works',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.cta': 'Consultation',
      'nav.mainAria': 'Main navigation',
      'nav.mobileAria': 'Mobile navigation',
      'nav.langAria': 'Choose language',
      'nav.menuToggleAria': 'Open or close navigation menu',

      // Hero
      'hero.badge': 'Permits & Immigration Services Since 1995',
      'hero.title1': 'Fast, Accurate & Trusted',
      'hero.titleHighlight': 'Foreign Worker Permit & Passport',
      'hero.title2': 'Solutions',
      'hero.desc': 'PT. Pancaran Sinar Abadi (PSA) has provided document processing and legalization services for companies and foreign workers since 1995 — from RPTKA, Pre-IMTA & IMTA, visas, KITAS, and passports to PT/PT PMA establishment.',
      'hero.ctaPrimary': 'Chat on WhatsApp',
      'hero.ctaSecondary': 'Explore Services',
      'hero.trust1': 'Established in 1995',
      'hero.trust2': 'Fast, accurate & efficient procedures',
      'hero.trust3': 'Professional & trusted consultants',
      'hero.cardTitle': 'What We Handle',
      'hero.cardSub': 'One-stop service for corporate legal documents and foreign worker immigration matters.',
      'hero.cardItem1': 'RPTKA, Pre-IMTA & IMTA, Visas',
      'hero.cardItem2': 'Work KITAS, KITAP & Family KITAS',
      'hero.cardItem3': 'New Passports, Renewals & e-Passports',
      'hero.cardItem4': 'PT / PT PMA Establishment & OSS/NIB',
      'hero.cardNote': 'Handled by professional, reliable and trusted consultants.',

      // About us
      'about.eyebrow': 'About Us',
      'about.title': 'PT. Pancaran Sinar Abadi — Your Business Permit & Administration Partner',
      'about.p1': 'PT. Pancaran Sinar Abadi (PSA) was established in 1995 and is widely known for its consistent service — for companies, institutions, government bodies, and individuals alike.',
      'about.p2': 'With that experience, we are expert in immigration documents and in obtaining permits for new businesses and branch openings in Indonesia, including immigration needs for expatriates and companies across Indonesia.',
      'about.point1': 'A registered PT, serving clients since 1995',
      'about.point2': 'Professional, reliable and trusted consultants',
      'about.point3': 'We handle everything your documents require until completion',
      'about.point4': 'Serving companies, institutions, government bodies and individuals',
      'about.stat1Num': '1995',
      'about.stat1Label': 'Established Since',
      'about.stat2Num': '31+',
      'about.stat2Label': 'Years of Experience',
      'about.stat3Num': '6+',
      'about.stat3Label': 'Types of Services Handled',
      'about.stat4Num': 'Jakarta',
      'about.stat4Label': 'Based in South Jakarta',
      'about.visionLabel': 'Our Vision',
      'about.visionText': 'To be Indonesia’s most trusted partner for permits and administrative solutions — professional, responsive, and focused on certainty of results for every client.',
      'about.missionLabel': 'Our Mission',
      'about.mission1': 'Deliver excellent service that is professional, fast, accurate and efficient in line with applicable regulations.',
      'about.mission2': 'Safeguard the security and confidentiality of every client document.',
      'about.mission3': 'Offer competitive pricing with a transparent process.',
      'about.mission4': 'Continuously develop our consultants’ expertise and our working network so every client need is handled until completion.',

      // Advantages
      'adv.eyebrow': 'Why Us',
      'adv.title': 'Why Choose PSA?',
      'adv.sub': 'Since 1995 we have been committed to delivering excellent service — professional, fast, efficient, and trusted.',
      'adv1.title': 'Professional & Trusted Consultants',
      'adv1.desc': 'Every application is handled by professional, reliable and trusted consultants.',
      'adv2.title': 'Fast, Accurate & Efficient Procedures',
      'adv2.desc': 'Processing procedures that are fast, accurate and efficient in line with applicable regulations.',
      'adv3.title': 'Competitive Pricing',
      'adv3.desc': 'We offer competitive pricing for every document processing service.',
      'adv4.title': 'Document Security Guaranteed',
      'adv4.desc': 'Guaranteed security for your company and personal documents.',
      'adv5.title': '100% Document Authenticity',
      'adv5.desc': 'Guaranteed 100% authenticity of every document we handle.',
      'adv6.title': 'Experience Since 1995',
      'adv6.desc': 'Serving companies, institutions, government bodies and individuals since 1995.',

      // Services
      'services.eyebrow': 'Our Services',
      'services.title': 'Corporate Legal Documents & Foreign Worker Permits',
      'services.sub': 'Covers corporate legal documents, foreign worker permits, visas, KITAS, and passports.',
      'services.cta': 'Consult about this service',

      'services.tka.tag': 'Foreign Workers',
      'services.tka.title': 'Foreign Worker Permit Consulting',
      'services.tka.desc': 'Assistance for companies employing foreign workers — from document planning until the permit is ready to use.',
      'services.tka.item1Title': 'RPTKA (Foreign Worker Utilization Plan)',
      'services.tka.item1Desc': 'Preparation and submission of new RPTKA, extensions, and changes of position or work location.',
      'services.tka.item2Title': 'Pre-IMTA & IMTA',
      'services.tka.item2Desc': 'Processing Pre-IMTA and IMTA plus the foreign worker notification under applicable regulations, including DLU calculation.',
      'services.tka.item3Title': 'Work KITAS (Limited Stay Permit)',
      'services.tka.item3Desc': 'Work KITAS (ITAS) processing from application and extension to sponsor changes and e-KITAS.',
      'services.tka.item4Title': 'KITAP',
      'services.tka.item4Desc': 'KITAP processing for top executives and foreign nationals who meet specific length-of-stay requirements.',
      'services.tka.item5Title': 'Business & Visit Visas',
      'services.tka.item5Desc': 'Single Entry & Multiple Entry Business Visas, plus visit visas for business surveys or corporate meetings.',

      'services.passport.tag': 'Passports',
      'services.passport.title': 'Passport Application & Renewal Services',
      'services.passport.desc': 'Passport services for business trips, schooling, holidays, and overseas job placement — handled tidily from start to finish.',
      'services.passport.item1Title': 'New Passport',
      'services.passport.item1Desc': 'First-time passport applications including form-filling assistance and document check support.',
      'services.passport.item2Title': 'Passport Renewal',
      'services.passport.item2Desc': 'Renewal of expiring passports with scheduled appointments and well-prepared documents.',
      'services.passport.item3Title': 'Data Changes',
      'services.passport.item3Desc': 'Changes to data such as name, date of birth, or family details in line with the latest official documents.',
      'services.passport.item4Title': 'Electronic Passport (e-Passport)',
      'services.passport.item4Desc': 'e-Passport processing with a biometric data chip for higher document security.',
      'services.passport.item5Title': 'Expedited Service',
      'services.passport.item5Desc': 'Fast processing for urgent needs, with document assistance until the passport is collected.',

      'services.biz.tag': 'Supporting Services',
      'services.biz.title': 'Business & Administration Support',
      'services.biz.desc': 'The first steps for local and foreign companies, complete with document legalization and family permits.',
      'services.biz.item1Title': 'Local PT & PT PMA Establishment',
      'services.biz.item1Desc': 'Company establishment, notarial deed, Ministry of Law decree, NPWP registration, and corporate bank account opening.',
      'services.biz.item2Title': 'Business Licenses & Certification (OSS/NIB)',
      'services.biz.item2Desc': 'OSS registration, NIB issuance, and sector-specific licenses and certifications matching your company KBLI.',
      'services.biz.item3Title': 'Document Legalization',
      'services.biz.item3Desc': 'Legalization at the Ministry of Law, Ministry of Foreign Affairs, and the destination embassy for documents used abroad.',
      'services.biz.item4Title': 'Family Visa (Family KITAS)',
      'services.biz.item4Desc': 'KITAS for spouse/children, family visas, and residence permit extensions accompanying foreign employees.',
      'services.biz.item5Title': 'Foreign Construction Company License',
      'services.biz.item5Desc': 'Licensing and permit processing for foreign construction companies operating in Indonesia.',

      // Process
      'process.eyebrow': 'How It Works',
      'process.title': 'Four Simple Steps to Your Permit',
      'process.sub': 'A clear, measurable workflow — you always know which stage your documents are in.',
      'process.step1Title': 'Consultation & Needs Analysis',
      'process.step1Desc': 'We listen to your needs, review your current permit status, then define the submission route along with estimated timeline and costs.',
      'process.step2Title': 'Document Collection & Verification',
      'process.step2Desc': 'We send the required document checklist, then verify completeness and validity before submitting to the authorities.',
      'process.step3Title': 'Processing & Monitoring',
      'process.step3Desc': 'Our team files the application, monitors the process at the relevant authorities, and keeps you informed of every development.',
      'process.step4Title': 'Permit Issued & Handover',
      'process.step4Desc': 'The issued document or permit is handed over with an extension guide so you are ready for the next deadline.',

      // FAQ
      'faq.eyebrow': 'FAQ',
      'faq.title': 'Frequently Asked Questions',
      'faq.sub': 'Have not found the answer you need? Our team is ready to help via WhatsApp.',
      'faq.cta': 'Ask Us Directly on WhatsApp',
      'faq.q1': 'How long does it take to process RPTKA and a work KITAS?',
      'faq.a1': 'Processing time depends on the type of permit and the completeness of your documents. After the initial consultation, we will provide an estimated timeline for the service you need.',
      'faq.q2': 'What documents are required for an RPTKA application?',
      'faq.a2': 'The usual requirements cover company data, data on the prospective foreign worker, and data on the person responsible for foreign workers. We send the full document checklist based on the permit type applied for.',
      'faq.q3': 'Can it be processed if my company does not have an NIB yet?',
      'faq.a3': 'Yes. As part of our supporting services, we can help with company establishment, OSS registration, and NIB issuance first before moving on to foreign worker permits.',
      'faq.q4': 'How much are your service fees?',
      'faq.a4': 'Our fees are competitive and depend on the permit type and number of workers. We provide a cost breakdown after consultation and before any work begins.',
      'faq.q5': 'Do you serve clients outside Jakarta?',
      'faq.a5': 'Yes. We serve companies, institutions, government bodies and individuals across Indonesia, including branch openings in various regions. Communication can be handled by phone and email.',
      'faq.q6': 'What is the difference between IMTA and Notification?',
      'faq.a6': 'IMTA is the older term for a permit to employ foreign workers, which has now been replaced by a notification mechanism to the Ministry of Manpower. We handle the notification process in line with the regulations currently in force.',
      'faq.q7': 'Can a passport be expedited for urgent needs?',
      'faq.a7': 'Yes. For urgent needs such as business or school departures, we offer an expedited service with priority scheduling and direct assistance. Completion time depends on quotas and the policy of the local immigration office.',
      'faq.q8': 'How does document legalization work for use abroad?',
      'faq.a8': 'Documents to be used abroad generally go through legalization at the Ministry of Law, Ministry of Foreign Affairs, and the destination embassy. We review your document requirements and handle all of those stages.',

      // Contact & form
      'contact.eyebrow': 'Contact Us',
      'contact.title': 'Ready to Start? Contact Our Team',
      'contact.sub': 'Tell us what you need, our team will get back to you shortly.',
      'contact.infoTitle': 'Contact Information',
      'contact.mapTitle': 'Our Office Location',
      'contact.mapLink': 'Open in Google Maps',
      'contact.addrLabel': 'Our Office',
      'contact.addrValue': 'Graha Erdalina Jl. K.H. Abdullah Syafei, Nomor 25 C-D – Tebet, South Jakarta 12840',
      'contact.phoneLabel': 'Phone / WhatsApp',
      'contact.emailLabel': 'Email',
      'contact.hoursLabel': 'Office Hours',
      'contact.hoursValue': 'Monday – Friday, 08.30 – 17.00 (GMT+7)',
      'contact.waBtn': 'Chat Directly on WhatsApp',
      'contact.formTitle': 'Consultation Form',
      'contact.formSub': 'Fill in the short form below and you will be redirected to WhatsApp with a pre-filled message.',
      'contact.formName': 'Full Name',
      'contact.formNamePh': 'Example: John Smith',
      'contact.formPhone': 'WhatsApp Number',
      'contact.formPhonePh': 'Example: 0812 3456 7890',
      'contact.formEmail': 'Email (optional)',
      'contact.formEmailPh': 'name@company.com',
      'contact.formService': 'Service You Need',
      'contact.formServicePh': 'Select a service',
      'contact.formOther': 'Other / Not sure yet',
      'contact.formMessage': 'Message',
      'contact.formMessagePh': 'Tell us what you need, for example the number of foreign workers or your expected deadline.',
      'contact.formSubmit': 'Send via WhatsApp',
      'contact.formNote': 'We never share your data with third parties.',
      'contact.floatWaAria': 'Contact us via WhatsApp',
      'contact.errRequired': 'Please complete your name, WhatsApp number, and message before sending.',
      'contact.errEmail': 'The email format is not valid. Example: name@company.com',
      'contact.waGeneral': 'Hello PSA (PT. Pancaran Sinar Abadi), I would like to consult about foreign worker permits and passport services.',
      'contact.waService': 'Hello PSA (PT. Pancaran Sinar Abadi), I would like to consult about the "{service}" service. Thank you.',
      'contact.waFormIntro': 'Hello PSA (PT. Pancaran Sinar Abadi), I would like a consultation. Here are my details:',
      'contact.lblName': 'Name',
      'contact.lblPhone': 'WhatsApp No.',
      'contact.lblEmail': 'Email',
      'contact.lblService': 'Service',
      'contact.lblMessage': 'Message',

      // Footer
      'footer.desc': 'Since 1995, PT. Pancaran Sinar Abadi (PSA) has served foreign company establishment and foreign worker document processing for companies, institutions, and individuals. We are expert in immigration documents and in permits for new businesses and branch openings in Indonesia.',
      'footer.quickTitle': 'Quick Links',
      'footer.servicesTitle': 'Services',
      'footer.servicesItem1': 'Foreign Worker Permits (RPTKA, Pre-IMTA & IMTA, KITAS)',
      'footer.servicesItem2': 'Passport & e-Passport Services',
      'footer.servicesItem3': 'PT / PT PMA Establishment & Business Licensing',
      'footer.servicesItem4': 'Corporate Legal Documents',
      'footer.contactTitle': 'Contact Us',
      'footer.rights': 'All rights reserved.',
      'footer.backToTop': 'Back to top',
    },
  };

  /* ============================================================
     STATE & HELPER
     ============================================================ */
  let currentLang = 'id';
  let formErrorKey = null; // key error yang sedang ditampilkan

  /** Ambil teks dari kamus; fallback ke kamus Indonesia. */
  function translate(lang, key) {
    const active = translations[lang] || translations.id;
    if (key && typeof active[key] === 'string') return active[key];
    if (key && typeof translations.id[key] === 'string') return translations.id[key];
    return '';
  }

  /* ============================================================
     BAHASA (ID / EN)
     ============================================================ */
  function applyLanguage(lang) {
    const active = translations[lang] ? lang : 'id';
    currentLang = active;

    document.documentElement.setAttribute('lang', active);

    // Teks biasa
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = translate(active, el.getAttribute('data-i18n'));
      if (value) el.textContent = value;
    });

    // Placeholder input/textarea
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const value = translate(active, el.getAttribute('data-i18n-placeholder'));
      if (value) el.setAttribute('placeholder', value);
    });

    // aria-label
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const value = translate(active, el.getAttribute('data-i18n-aria-label'));
      if (value) el.setAttribute('aria-label', value);
    });

    // Judul halaman & meta description
    document.title = translate(active, 'meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', translate(active, 'meta.description'));

    // Tombol bahasa
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === active;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Pesan error formulir (bila sedang tampil) ikut berganti bahasa
    if (formErrorKey) renderFormError(formErrorKey);

    // Pesan WhatsApp pre-filled mengikuti bahasa aktif
    updateWaLinks(active);

    // Panel FAQ yang terbuka perlu diukur ulang setelah teks berubah
    syncFaqHeights();

    // Simpan pilihan bahasa
    try {
      localStorage.setItem(STORAGE_KEY, active);
    } catch (e) {
      /* localStorage tidak tersedia (mode privat) — abaikan */
    }
  }

  /** Perbarui semua tautan WhatsApp (data-wa) dengan pesan sesuai bahasa. */
  function updateWaLinks(lang) {
    document.querySelectorAll('[data-wa]').forEach((el) => {
      const key = el.getAttribute('data-wa');
      let message;

      if (key === 'general') {
        message = translate(lang, 'contact.waGeneral');
      } else {
        const service = translate(lang, key);
        message = translate(lang, 'contact.waService').replace('{service}', service);
      }

      el.setAttribute('href', WA_BASE + '?text=' + encodeURIComponent(message));
    });
  }

  /* ============================================================
     NAVBAR & MENU MOBILE
     ============================================================ */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const iconMenu = document.getElementById('iconMenu');
    const iconClose = document.getElementById('iconClose');

    // Bayangan navbar saat halaman di-scroll
    const onScroll = () => {
      if (navbar) navbar.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!menuBtn || !mobileMenu) return;

    const setMenu = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (iconMenu) iconMenu.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    };

    menuBtn.addEventListener('click', () => {
      setMenu(mobileMenu.classList.contains('hidden'));
    });

    // Tutup menu setelah tautan dipilih
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    // Tutup menu saat layar melebar ke ukuran desktop atau tombol Esc ditekan
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });
  }

  /* ============================================================
     ACCORDION FAQ
     ============================================================ */
  function initFaq() {
    const items = Array.from(document.querySelectorAll('.faq-item'));
    if (!items.length) return;

    const setItem = (item, open) => {
      const toggle = item.querySelector('.faq-toggle');
      const panel = item.querySelector('.faq-panel');

      item.classList.toggle('open', open);
      if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
    };

    items.forEach((item) => {
      const toggle = item.querySelector('.faq-toggle');
      if (!toggle) return;

      toggle.addEventListener('click', () => {
        const willOpen = !item.classList.contains('open');

        // Hanya satu panel yang terbuka pada satu waktu
        items.forEach((other) => {
          if (other !== item) setItem(other, false);
        });

        setItem(item, willOpen);
      });
    });

    // Buka pertanyaan pertama secara default
    setItem(items[0], true);
  }

  /** Hitung ulang tinggi panel FAQ yang terbuka (dipanggil setelah teks/bahasa berubah). */
  function syncFaqHeights() {
    document.querySelectorAll('.faq-item.open .faq-panel').forEach((panel) => {
      panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  }

  /* ============================================================
     ANIMASI MUNCUL SAAT SCROLL
     ============================================================ */
  function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ============================================================
     FORMULIR KONSULTASI -> WHATSAPP
     ============================================================ */
  function renderFormError(key) {
    const box = document.getElementById('formError');
    if (!box) return;

    formErrorKey = key || null;

    if (!key) {
      box.classList.add('hidden');
      box.textContent = '';
      return;
    }

    box.textContent = translate(currentLang, key);
    box.classList.remove('hidden');
  }

  function initForm() {
    const form = document.getElementById('consultForm');
    if (!form) return;

    const nameInput = document.getElementById('cf-name');
    const phoneInput = document.getElementById('cf-phone');
    const emailInput = document.getElementById('cf-email');
    const serviceInput = document.getElementById('cf-service');
    const messageInput = document.getElementById('cf-message');
    const fields = [nameInput, phoneInput, emailInput, messageInput];

    const clearErrors = () => {
      fields.forEach((el) => {
        if (el) el.classList.remove('field-error');
      });
      renderFormError(null);
    };

    fields.forEach((el) => {
      if (el) el.addEventListener('input', clearErrors);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';
      const serviceKey = serviceInput ? serviceInput.value : '';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Validasi field wajib
      if (!name || !phone || !message) {
        renderFormError('contact.errRequired');
        if (!name && nameInput) nameInput.classList.add('field-error');
        if (!phone && phoneInput) phoneInput.classList.add('field-error');
        if (!message && messageInput) messageInput.classList.add('field-error');
        const firstInvalid = form.querySelector('.field-error');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Validasi email (opsional, tapi dicek formatnya bila diisi)
      if (email && !emailPattern.test(email)) {
        renderFormError('contact.errEmail');
        if (emailInput) {
          emailInput.classList.add('field-error');
          emailInput.focus();
        }
        return;
      }

      // Susun pesan WhatsApp sesuai bahasa aktif
      const lines = [translate(currentLang, 'contact.waFormIntro'), ''];
      lines.push(translate(currentLang, 'contact.lblName') + ': ' + name);
      lines.push(translate(currentLang, 'contact.lblPhone') + ': ' + phone);

      if (email) {
        lines.push(translate(currentLang, 'contact.lblEmail') + ': ' + email);
      }

      if (serviceKey) {
        lines.push(translate(currentLang, 'contact.lblService') + ': ' + translate(currentLang, serviceKey));
      }

      lines.push(translate(currentLang, 'contact.lblMessage') + ': ' + message);

      const waUrl = WA_BASE + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(waUrl, '_blank', 'noopener');
    });
  }

  /* ============================================================
     AOS — ANIMATE ON SCROLL
     Mengaktifkan animasi untuk elemen ber-atribut data-aos
     (mis. data-aos="fade-up" data-aos-delay="100").
     Animasi .reveal lama tetap berjalan seperti semula.
     ============================================================ */
  function initAos() {
    if (!window.AOS || typeof window.AOS.init !== 'function') return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      offset: 60,
      once: true,
      disable: reduceMotion,
    });

    // Hitung ulang posisi pemicu setelah font & aset selesai dimuat
    window.addEventListener('load', () => {
      if (typeof window.AOS.refreshHard === 'function') {
        window.AOS.refreshHard();
      }
    });
  }

  /* ============================================================
     INISIALISASI
     ============================================================ */
  function init() {
    // Ikon Lucide dari CDN — bila gagal dimuat halaman tetap berfungsi
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    initAos();
    initNavbar();
    initFaq();
    initReveal();
    initForm();

    // Tombol ganti bahasa (ID | EN)
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });

    // Bahasa awal: pilihan tersimpan -> bahasa browser -> Indonesia
    let initial = 'id';

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && translations[saved]) {
        initial = saved;
      } else if (navigator.language && navigator.language.toLowerCase().indexOf('en') === 0) {
        initial = 'en';
      }
    } catch (e) {
      /* localStorage tidak tersedia — gunakan bahasa default */
    }

    applyLanguage(initial);

    // Hitung ulang tinggi panel FAQ setelah font selesai dimuat / layar berubah
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncFaqHeights);
    }
    window.addEventListener('load', syncFaqHeights);
    window.addEventListener('resize', syncFaqHeights);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
