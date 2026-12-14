// CV. Bagasmandiri - Multi-Language Dictionary, SVG Flags & Motion i18n Engine
// Supported languages: id (Bahasa Indonesia), en (English), zh (简体中文), ja (日本語), ko (한국어)

const BM_LANG_META = {
    id: {
        short: "ID",
        native: "Indonesia",
        flagSvg: `<svg viewBox="0 0 28 20" class="w-5 h-3.5 rounded-[3px] shadow-sm shrink-0 ring-1 ring-black/15" aria-hidden="true"><rect width="28" height="10" fill="#E11D2E"/><rect y="10" width="28" height="10" fill="#FFFFFF"/></svg>`
    },
    en: {
        short: "EN",
        native: "English",
        flagSvg: `<svg viewBox="0 0 28 20" class="w-5 h-3.5 rounded-[3px] overflow-hidden shadow-sm shrink-0 ring-1 ring-black/15" aria-hidden="true"><rect width="28" height="20" fill="#012169"/><path d="M0 0L28 20M28 0L0 20" stroke="#FFFFFF" stroke-width="3.8"/><path d="M0 0L28 20M28 0L0 20" stroke="#C8102E" stroke-width="1.8"/><path d="M14 0V20M0 10H28" stroke="#FFFFFF" stroke-width="6"/><path d="M14 0V20M0 10H28" stroke="#C8102E" stroke-width="3.4"/></svg>`
    },
    zh: {
        short: "中文",
        native: "简体中文",
        flagSvg: `<svg viewBox="0 0 28 20" class="w-5 h-3.5 rounded-[3px] shadow-sm shrink-0 ring-1 ring-black/15" aria-hidden="true"><rect width="28" height="20" fill="#DE2910"/><polygon points="5.5,2.6 6.4,5.3 9.2,5.3 6.9,7 7.8,9.7 5.5,8 3.2,9.7 4.1,7 1.8,5.3 4.6,5.3" fill="#FFDE00"/><circle cx="11.2" cy="2.6" r="0.85" fill="#FFDE00"/><circle cx="13" cy="4.6" r="0.85" fill="#FFDE00"/><circle cx="13" cy="7.2" r="0.85" fill="#FFDE00"/><circle cx="11.2" cy="9.2" r="0.85" fill="#FFDE00"/></svg>`
    },
    ja: {
        short: "JP",
        native: "日本語",
        flagSvg: `<svg viewBox="0 0 28 20" class="w-5 h-3.5 rounded-[3px] shadow-sm shrink-0 ring-1 ring-black/15" aria-hidden="true"><rect width="28" height="20" fill="#FFFFFF"/><circle cx="14" cy="10" r="5.5" fill="#BC002D"/></svg>`
    },
    ko: {
        short: "KR",
        native: "한국어",
        flagSvg: `<svg viewBox="0 0 28 20" class="w-5 h-3.5 rounded-[3px] shadow-sm shrink-0 ring-1 ring-black/15" aria-hidden="true"><rect width="28" height="20" fill="#FFFFFF"/><g transform="translate(14,10)"><path d="M-4.6,0 A4.6,4.6 0 0,1 4.6,0 A2.3,2.3 0 0,1 0,0 A2.3,2.3 0 0,0 -4.6,0 Z" fill="#CD2E3A"/><path d="M4.6,0 A4.6,4.6 0 0,1 -4.6,0 A2.3,2.3 0 0,1 0,0 A2.3,2.3 0 0,0 4.6,0 Z" fill="#0047A0"/></g><g stroke="#111827" stroke-width="1.15" stroke-linecap="butt"><line x1="4.2" y1="5.8" x2="7.4" y2="2.6"/><line x1="5.6" y1="7.2" x2="8.8" y2="4"/><line x1="20.6" y1="2.6" x2="23.8" y2="5.8"/><line x1="19.2" y1="4" x2="22.4" y2="7.2"/><line x1="4.2" y1="14.2" x2="7.4" y2="17.4"/><line x1="5.6" y1="12.8" x2="8.8" y2="16"/><line x1="20.6" y1="17.4" x2="23.8" y2="14.2"/><line x1="19.2" y1="16" x2="22.4" y2="12.8"/></g></svg>`
    }
};

const BM_TRANSLATIONS = {
    id: {
        meta_title: "CV. Bagasmandiri - Jasa Pengiriman Logistik & Trucking B2B",
        meta_desc: "CV. Bagasmandiri melayani jasa logistik, transportasi, dan armada trucking untuk kawasan industri Bekasi, Karawang, Jakarta, dan sekitarnya.",

        nav_subtitle: "LOGISTIK & TRUCKING",
        nav_home: "Home",
        nav_about: "Tentang Kami",
        nav_advantages: "Keunggulan",
        nav_fleet: "Armada",
        nav_tracking: "Cek Resi",
        nav_tracking_mobile: "Cek Status Resi",
        nav_testimonials: "Testimoni",
        nav_testimonials_mobile: "Testimoni Klien",
        nav_rfq: "Minta Penawaran",
        nav_contact: "Kontak",

        hero_badge: "Spesialis Jasa Pengiriman Logistik & Trucking",
        hero_title: "Solusi Transportasi & Rantai Pasok Industri Andal",
        hero_desc: "Berdiri sejak tahun 2015, CV. Bagasmandiri menghadirkan solusi logistik regional yang aman, efisien, dan tepat waktu untuk berbagai industri manufaktur dan otomotif terkemuka.",
        hero_cta_wa: "Hubungi via WhatsApp",
        hero_cta_rfq: "Minta Estimasi Tarif",
        hero_cta_pdf: "Unduh Compro (PDF)",

        stat_exp_label: "Tahun Pengalaman Logistik",
        stat_ontime_label: "Ketepatan Waktu (On-Time JIT)",
        stat_kir_label: "Armada Lulus Uji KIR",
        stat_incident_val: "Zero",
        stat_incident_label: "Major Incident Record",

        about_title: "Sejarah & Profil Perusahaan",
        about_p1: "CV. Bagasmandiri berdiri sejak tahun 2015 dan bergerak di bidang jasa logistik, transportasi, dan trucking. Dengan pengalaman lebih dari 10 tahun melayani pengiriman barang dan sparepart perusahaan, kami telah dipercaya oleh berbagai perusahaan besar di sektor otomotif dan industri manufaktur.",
        about_p2: "Kami berkomitmen untuk menghadirkan layanan pengiriman yang aman, tepat waktu, dan efisien dengan armada lengkap serta tim operasional yang berdedikasi tinggi.",
        legal_title: "Legalitas Resmi Perusahaan",
        legal_nib: "Nomor Induk Berusaha (NIB)",
        vision_label: "VISI",
        vision_text: "\"Menjadi perusahaan logistik dan transportasi terpercaya di Indonesia yang mampu memberikan pelayanan terbaik, aman, tepat waktu, dan profesional kepada setiap pelanggan.\"",
        mission_label: "MISI",
        mission_1: "Memberikan layanan pengiriman yang cepat, aman, dan efisien.",
        mission_2: "Membangun kepercayaan dan hubungan jangka panjang dengan pelanggan melalui pelayanan yang berkualitas.",
        mission_3: "Menyediakan armada yang terawat, modern, dan sesuai kebutuhan distribusi.",
        mission_4: "Mendukung pertumbuhan bisnis pelanggan dengan solusi logistik yang andal.",
        mission_5: "Menjadi mitra strategis bagi perusahaan dalam memenuhi kebutuhan distribusi dan supply chain.",

        adv_eyebrow: "Komitmen Pelayanan",
        adv_title: "Mengapa Memilih CV. Bagasmandiri?",
        adv_1_title: "Presisi Waktu JIT",
        adv_1_desc: "Mendukung sistem produksi <i>Just-In-Time</i> agar perakitan manufaktur berjalan tanpa jeda pengiriman.",
        adv_2_title: "Standar K3 Pabrik",
        adv_2_desc: "Pengemudi terlatih mematuhi regulasi keselamatan kerja dan APD lengkap saat bongkar muat di kawasan industri.",
        adv_3_title: "Armada Prima & Uji KIR",
        adv_3_desc: "Pemeriksaan teknis rutin berkala memastikan unit selalu layak jalan dan siap untuk jadwal pengiriman intensif.",
        adv_4_title: "Spesialis Koridor Industri",
        adv_4_desc: "Memahami rute efisien lintasan kawasan industri Cikarang, Karawang, Cibitung, hingga Jabodetabek.",

        fleet_title: "Layanan & Armada Tersedia",
        fleet_subtitle: "Menyediakan pengiriman barang & sparepart perusahaan, distribusi antar kawasan industri, serta trucking regional.",
        fleet_area: "📍 Area Layanan Utama: Bekasi, Karawang, Jakarta, dan sekitarnya",
        spec_dim_label: "Estimasi Dimensi:",
        spec_cap_label: "Kapasitas Muatan:",
        spec_door_label: "Akses Pintu:",

        fleet_1_tag: "Heavy Logistics",
        fleet_1_title: "Truck CDD Long Wingbox",
        fleet_1_desc: "Armada kapasitas besar dengan akses buka samping fleksibel. Sangat ideal untuk distribusi logistik regional ritase tinggi produk industri.",
        fleet_1_cap: "Hingga 7 – 8 Ton",
        fleet_1_door: "Full Wingbox (Buka Samping Kanan & Kiri)",

        fleet_2_tag: "Medium Truck",
        fleet_2_title: "Engkel Box",
        fleet_2_desc: "Truk box tertutup untuk pengiriman material dan onderdil pabrik dengan jaminan proteksi penuh dari cuaca ekstrem selama perjalanan rute industri.",
        fleet_2_cap: "Hingga 2 – 2.5 Ton",
        fleet_2_door: "Pintu Box Belakang Tertutup",

        fleet_3_tag: "Light Commercial",
        fleet_3_title: "Pickup Box & Blindvan",
        fleet_3_desc: "Armada komersial lincah untuk pengiriman pasokan komponen pabrik mendesak skala kecil rute area padat atau kawasan industri tertentu.",
        fleet_3_cap: "Hingga 800 Kg – 1 Ton",
        fleet_3_door: "Pintu Belakang & Samping Geser",

        track_eyebrow: "Live Check",
        track_title: "Cek Status Pengiriman Surat Jalan (SJ)",
        track_desc: "Masukkan nomor Surat Jalan atau nomor referensi DO pengiriman Anda untuk pengecekan cepat status unit operasional di rute.",
        track_placeholder: "Contoh: BM-2026-089 atau 80154",
        track_btn: "Lacak Status",
        track_res_sj: "No. SJ:",
        track_res_badge: "Sedang Berjalan",
        track_res_fleet_label: "Armada:",
        track_res_route_label: "Rute:",
        track_res_route_val: "Koridor MM2100 → KIIC Karawang",
        track_res_status_label: "Status:",
        track_res_status_val: "Pengiriman sesuai jadwal JIT. Hubungi dispatcher WhatsApp untuk koordinasi pintu bongkar pabrik.",

        testi_eyebrow: "Social Proof",
        testi_title: "Ulasan & Kepercayaan Mitra Industri",
        testi_subtitle: "Bukti dedikasi layanan operasional harian yang kami hadirkan untuk para praktisi supply chain dan manufaktur.",
        testi_1_quote: "\"Ritase pengiriman komponen tier-1 dari kawasan Cikarang ke Karawang berjalan konsisten. Koordinasi driver sangat disiplin terhadap APD dan prosedur K3 saat muat di pabrik kami.\"",
        testi_1_role: "Logistics Section Head",
        testi_1_company: "Perusahaan Manufaktur Komponen Otomotif",
        testi_2_quote: "\"Unit CDD Long Wingbox selalu dalam kondisi bersih dan terawat. Sangat membantu menjaga kargo sparepart paletan tetap aman dari cuaca dan debu jalan raya.\"",
        testi_2_role: "Supply Chain Coordinator",
        testi_2_company: "Pabrik Perakitan Mesin Industri",
        testi_3_quote: "\"Respon penawaran kontrak cepat dan fleksibel saat kami membutuhkan armada tambahan mendadak untuk pengiriman pasokan darurat antar kawasan industri.\"",
        testi_3_role: "Plant Operations Lead",
        testi_3_company: "Distributor Logistik Regional Jabodetabek",

        rfq_eyebrow: "Fast Quotation",
        rfq_title: "Minta Estimasi Tarif Pengiriman",
        rfq_subtitle: "Isi detail kebutuhan rute pengiriman industri Anda. Data penawaran akan langsung tercatat dan terhubung ke WhatsApp resmi operasional.",
        rfq_name_label: "Nama Perusahaan / PIC *",
        rfq_name_ph: "PT / Bpk. ...",
        rfq_fleet_label: "Pilihan Unit Armada *",
        rfq_opt_1: "Truck CDD Long Wingbox",
        rfq_opt_2: "Engkel Box",
        rfq_opt_3: "Pickup Box & Blindvan",
        rfq_opt_4: "Butuh Rekomendasi Unit",
        rfq_origin_label: "Titik Asal Muat (Origin) *",
        rfq_origin_ph: "Contoh: Kawasan MM2100 Cikarang",
        rfq_dest_label: "Titik Tujuan Bongkar (Destination) *",
        rfq_dest_ph: "Contoh: KIIC Karawang Barat",
        rfq_notes_label: "Keterangan Tambahan / Jenis Muatan",
        rfq_notes_ph: "Contoh: Muatan sparepart otomotif palet, estimasi 2 ritase/minggu",
        rfq_submit_btn: "Kirim Permintaan Tarif via WhatsApp",
        rfq_submitting: "Mencatat Penawaran...",

        clients_title: "Telah Dipercaya Oleh Berbagai Perusahaan Terkemuka",

        contact_title: "Mulai Kerja Sama Dengan Kami",
        contact_desc: "Butuh penawaran harga kontrak pengiriman atau informasi ketersediaan rute? Hubungi tim admin & operasional kami.",
        contact_phone_label: "Telepon Kantor",
        contact_wa_label: "WhatsApp Bisnis",
        contact_wa_alt: "Alternatif:",
        contact_email_label: "Email Resmi",
        contact_office_label: "Kantor Operasional",
        contact_review_badge: "Ulasan Google Bisnis Terverifikasi",
        contact_maps_btn: "📍 Buka Rute di Google Maps",
        contact_wa_btn: "Hubungi via WhatsApp (Fast Response)",

        footer_copyright: "© 2026 CV. Bagasmandiri. All Rights Reserved.",
        float_wa: "Chat WhatsApp",

        fleet_filter_all: "Semua Armada",
        fleet_filter_heavy: "Heavy (Wingbox)",
        fleet_filter_medium: "Medium (Engkel)",
        fleet_filter_light: "Light (Pickup)",
        fleet_tap_detail: "Ketuk untuk detail & spesifikasi",
        fleet_modal_ideal_label: "Rekomendasi Muatan:",
        fleet_1_ideal: "Komponen otomotif paletan, bahan baku pabrik volume besar, distribusi ritase tinggi antar kawasan industri.",
        fleet_2_ideal: "Sparepart mesin, produk manufaktur kemasan dus/peti, material sensitif cuaca.",
        fleet_3_ideal: "Pasokan komponen darurat (urgent JIT), suku cadang skala kecil, pengiriman area akses padat.",
        fleet_modal_cta: "Pilih Armada Ini & Minta Tarif",
        fleet_modal_close: "Tutup",
        track_found_btn: "Status Ditemukan",
        rfq_sent_btn: "Terkirim · Membuka WhatsApp",
        reduced_motion_label: "Kurangi gerakan",

        hero_eyebrow_editorial: "EST. 2015 · B2B INDUSTRIAL TRUCKING",
        hero_title_editorial: "Dipercaya Pabrikan Global. Menguasai Koridor Industri Indonesia.",
        hero_desc_editorial: "Sejak 2015, CV. Bagasmandiri menjadi mitra angkutan darat antar-pabrik untuk perusahaan manufaktur dan otomotif PMA asal Jepang, Korea Selatan, dan China di koridor Bekasi, Karawang, hingga Jakarta.",
        globe_badge: "STANDAR KLIEN MULTINASIONAL · OPERASIONAL DOMESTIK",
        globe_caption_title: "Koridor Pabrikan PMA → Hub Jawa Barat",
        globe_caption_sub: "Jepang · Korea · China → Cikarang, Karawang & Jakarta",
        globe_drag_hint: "Geser bola dunia",
        sec_01_label: "01 / CERITA & KOMITMEN",
        sec_02_label: "02 / STANDAR OPERASIONAL",
        sec_03_label: "03 / KATALOG ARMADA",
        sec_04_label: "04 / PELACAKAN SURAT JALAN",
        sec_05_label: "05 / KEPERCAYAAN MITRA",
        sec_06_label: "06 / PERMINTAAN PENAWARAN",
        sec_07_label: "07 / HUB OPERASIONAL",
        founder_quote: "“Ketepatan waktu di gerbang pabrik bukan sekadar target operasional—itu adalah komitmen kami untuk menjaga lini produksi setiap mitra tetap berjalan tanpa henti.”",
        founder_attrib: "Manajemen Operasional · CV. Bagasmandiri",
        fleet_1_meta: "HEAVY LOGISTICS · 7 – 8 TON",
        fleet_2_meta: "MEDIUM TRUCK · 2 – 2.5 TON",
        fleet_3_meta: "LIGHT COMMERCIAL · 0.8 – 1 TON",

        wa_msg_hero: "Halo CV. Bagasmandiri, saya ingin berkonsultasi mengenai kebutuhan jasa logistik dan trucking.",
        wa_msg_contact: "Halo CV. Bagasmandiri, saya tertarik untuk bekerja sama terkait layanan logistik.",
        wa_msg_float: "Halo CV. Bagasmandiri, saya ingin tanya jadwal dan ketersediaan armada.",
        wa_rfq_intro: "Halo CV. Bagasmandiri,\n\nSaya ingin meminta penawaran harga pengiriman dengan rincian berikut:",
        wa_rfq_name: "Nama / Perusahaan",
        wa_rfq_fleet: "Pilihan Armada",
        wa_rfq_origin: "Asal Muat",
        wa_rfq_dest: "Tujuan Bongkar",
        wa_rfq_notes: "Catatan/Muatan",
        wa_rfq_outro: "Mohon info ketersediaan unit dan estimasi tarifnya. Terima kasih!"
    },

    en: {
        meta_title: "CV. Bagasmandiri - B2B Industrial Logistics & Trucking Services",
        meta_desc: "CV. Bagasmandiri provides reliable B2B logistics, factory-to-factory transportation, and trucking fleets across Bekasi, Karawang, Jakarta, and surrounding industrial estates.",

        nav_subtitle: "LOGISTICS & TRUCKING",
        nav_home: "Home",
        nav_about: "About Us",
        nav_advantages: "Advantages",
        nav_fleet: "Fleet",
        nav_tracking: "Track DO",
        nav_tracking_mobile: "Track Delivery Order",
        nav_testimonials: "Testimonials",
        nav_testimonials_mobile: "Client Testimonials",
        nav_rfq: "Get Quote",
        nav_contact: "Contact",

        hero_badge: "B2B Logistics & Industrial Trucking Specialist",
        hero_title: "Reliable Industrial Transportation & Supply Chain Solutions",
        hero_desc: "Established in 2015, CV. Bagasmandiri delivers safe, efficient, and punctual regional logistics solutions for leading manufacturing and automotive industries.",
        hero_cta_wa: "Contact via WhatsApp",
        hero_cta_rfq: "Request Rate Quote",
        hero_cta_pdf: "Download Profile (PDF)",

        stat_exp_label: "Years of Logistics Experience",
        stat_ontime_label: "On-Time Delivery (JIT)",
        stat_kir_label: "KIR Roadworthy Certified Fleet",
        stat_incident_val: "Zero",
        stat_incident_label: "Major Incident Record",

        about_title: "Company History & Profile",
        about_p1: "Founded in 2015, CV. Bagasmandiri operates in B2B logistics, transportation, and commercial trucking. With over 10 years of experience transporting industrial cargo and corporate spare parts, we are trusted by major companies across the automotive and manufacturing sectors.",
        about_p2: "We are committed to delivering safe, punctual, and cost-efficient freight services backed by a well-maintained fleet and a highly dedicated operations team.",
        legal_title: "Official Business Registration",
        legal_nib: "Business Identification Number (NIB)",
        vision_label: "VISION",
        vision_text: "\"To become a trusted logistics and transportation company in Indonesia delivering the highest standard of safe, punctual, and professional service to every client.\"",
        mission_label: "MISSION",
        mission_1: "Provide fast, safe, and efficient cargo delivery services.",
        mission_2: "Build long-term trust and partnerships with clients through consistent service quality.",
        mission_3: "Maintain a modern, roadworthy fleet tailored to industrial distribution requirements.",
        mission_4: "Support client business growth with dependable logistics solutions.",
        mission_5: "Serve as a strategic partner for corporate distribution and supply chain operations.",

        adv_eyebrow: "Service Commitment",
        adv_title: "Why Choose CV. Bagasmandiri?",
        adv_1_title: "JIT Time Precision",
        adv_1_desc: "Supporting <i>Just-In-Time</i> production schedules to keep manufacturing assembly lines running without delivery interruptions.",
        adv_2_title: "Factory HSE Standards",
        adv_2_desc: "Trained drivers strictly comply with workplace safety regulations and full PPE requirements during industrial estate loading and unloading.",
        adv_3_title: "Prime Fleet & KIR Certified",
        adv_3_desc: "Scheduled preventive maintenance ensures every vehicle remains roadworthy and ready for high-frequency delivery runs.",
        adv_4_title: "Industrial Corridor Specialist",
        adv_4_desc: "Deep mastery of optimal routes connecting Cikarang, Karawang, Cibitung, and Greater Jakarta (Jabodetabek) industrial zones.",

        fleet_title: "Services & Available Fleet",
        fleet_subtitle: "Providing corporate goods & spare parts delivery, inter-industrial estate distribution, and regional B2B trucking.",
        fleet_area: "📍 Primary Service Area: Bekasi, Karawang, Jakarta, and surrounding areas",
        spec_dim_label: "Est. Dimensions:",
        spec_cap_label: "Payload Capacity:",
        spec_door_label: "Door Access:",

        fleet_1_tag: "Heavy Logistics",
        fleet_1_title: "CDD Long Wingbox Truck",
        fleet_1_desc: "High-capacity truck with flexible dual side-opening wings. Ideal for high-frequency regional industrial distribution and palletized cargo.",
        fleet_1_cap: "Up to 7 – 8 Tons",
        fleet_1_door: "Full Wingbox (Left & Right Side Opening)",

        fleet_2_tag: "Medium Truck",
        fleet_2_title: "Engkel Box Truck (CDE)",
        fleet_2_desc: "Enclosed box truck designed for factory materials and spare parts with complete weather protection across industrial routes.",
        fleet_2_cap: "Up to 2 – 2.5 Tons",
        fleet_2_door: "Enclosed Rear Box Doors",

        fleet_3_tag: "Light Commercial",
        fleet_3_title: "Pickup Box & Blindvan",
        fleet_3_desc: "Agile commercial vehicles tailored for urgent small-scale factory component deliveries across dense urban or industrial corridors.",
        fleet_3_cap: "Up to 800 Kg – 1 Ton",
        fleet_3_door: "Rear & Sliding Side Doors",

        track_eyebrow: "Live Check",
        track_title: "Track Delivery Order (DO / SJ) Status",
        track_desc: "Enter your Delivery Order (Surat Jalan) or reference number for a quick status check of our operational unit in transit.",
        track_placeholder: "Example: BM-2026-089 or 80154",
        track_btn: "Track Status",
        track_res_sj: "DO / SJ No.:",
        track_res_badge: "In Transit",
        track_res_fleet_label: "Fleet Unit:",
        track_res_route_label: "Route:",
        track_res_route_val: "MM2100 Corridor → KIIC Karawang",
        track_res_status_label: "Status:",
        track_res_status_val: "Shipment is on schedule (JIT). Please contact our WhatsApp dispatcher for factory unloading dock coordination.",

        testi_eyebrow: "Social Proof",
        testi_title: "Reviews & Trust from Industrial Partners",
        testi_subtitle: "Proof of the daily operational dedication we deliver to supply chain and manufacturing professionals.",
        testi_1_quote: "\"Tier-1 component delivery runs from Cikarang to Karawang have been consistently reliable. Drivers strictly follow PPE and HSE protocols during loading at our plant.\"",
        testi_1_role: "Logistics Section Head",
        testi_1_company: "Automotive Component Manufacturing Company",
        testi_2_quote: "\"Their CDD Long Wingbox units are always clean and well-maintained, keeping our palletized spare parts cargo fully protected from weather and road dust.\"",
        testi_2_role: "Supply Chain Coordinator",
        testi_2_company: "Industrial Machinery Assembly Plant",
        testi_3_quote: "\"Fast contract quotation response and great flexibility whenever we need urgent additional fleet units for emergency inter-estate deliveries.\"",
        testi_3_role: "Plant Operations Lead",
        testi_3_company: "Greater Jakarta Regional Logistics Distributor",

        rfq_eyebrow: "Fast Quotation",
        rfq_title: "Request Freight Rate Quotation",
        rfq_subtitle: "Fill in your industrial delivery route requirements. Your inquiry will be logged directly and connected to our official operations WhatsApp.",
        rfq_name_label: "Company Name / PIC *",
        rfq_name_ph: "Company / Mr. / Ms. ...",
        rfq_fleet_label: "Select Fleet Unit *",
        rfq_opt_1: "CDD Long Wingbox Truck",
        rfq_opt_2: "Engkel Box Truck (CDE)",
        rfq_opt_3: "Pickup Box & Blindvan",
        rfq_opt_4: "Need Unit Recommendation",
        rfq_origin_label: "Loading Point (Origin) *",
        rfq_origin_ph: "Example: MM2100 Industrial Town, Cikarang",
        rfq_dest_label: "Unloading Point (Destination) *",
        rfq_dest_ph: "Example: KIIC West Karawang",
        rfq_notes_label: "Additional Notes / Cargo Type",
        rfq_notes_ph: "Example: Palletized automotive spare parts, est. 2 trips/week",
        rfq_submit_btn: "Send Rate Inquiry via WhatsApp",
        rfq_submitting: "Recording Inquiry...",

        clients_title: "Trusted by Leading Manufacturing & Automotive Companies",

        contact_title: "Start Partnering With Us",
        contact_desc: "Need a contract freight quotation or route availability details? Reach out to our administration and operations team.",
        contact_phone_label: "Office Telephone",
        contact_wa_label: "Business WhatsApp",
        contact_wa_alt: "Alternative:",
        contact_email_label: "Official Email",
        contact_office_label: "Operations Office",
        contact_review_badge: "Verified Google Business Reviews",
        contact_maps_btn: "📍 Open Route in Google Maps",
        contact_wa_btn: "Contact via WhatsApp (Fast Response)",

        footer_copyright: "© 2026 CV. Bagasmandiri. All Rights Reserved.",
        float_wa: "WhatsApp Chat",

        fleet_filter_all: "All Fleet",
        fleet_filter_heavy: "Heavy (Wingbox)",
        fleet_filter_medium: "Medium (Engkel)",
        fleet_filter_light: "Light (Pickup)",
        fleet_tap_detail: "Tap for specs & details",
        fleet_modal_ideal_label: "Recommended Cargo:",
        fleet_1_ideal: "Palletized automotive components, high-volume factory raw materials, high-frequency inter-estate runs.",
        fleet_2_ideal: "Machinery spare parts, boxed/crated manufacturing goods, weather-sensitive industrial materials.",
        fleet_3_ideal: "Urgent JIT component replenishment, small-batch spare parts, dense urban or plant-access deliveries.",
        fleet_modal_cta: "Select This Fleet & Request Quote",
        fleet_modal_close: "Close",
        track_found_btn: "Status Found",
        rfq_sent_btn: "Sent · Opening WhatsApp",
        reduced_motion_label: "Reduce motion",

        hero_eyebrow_editorial: "EST. 2015 · B2B INDUSTRIAL TRUCKING",
        hero_title_editorial: "Trusted by Global Manufacturers. Mastering Indonesia's Industrial Corridor.",
        hero_desc_editorial: "Since 2015, CV. Bagasmandiri has served as a dedicated factory-to-factory ground trucking partner for Japanese, Korean, and Chinese multinational plants across Bekasi, Karawang, and Greater Jakarta.",
        globe_badge: "GLOBAL CLIENT STANDARDS · LOCAL ROAD MASTERY",
        globe_caption_title: "MNC Manufacturing Partners → West Java Hub",
        globe_caption_sub: "Japan · Korea · China → Cikarang, Karawang & Jakarta",
        globe_drag_hint: "Drag to rotate",
        sec_01_label: "01 / STORY & COMMITMENT",
        sec_02_label: "02 / OPERATIONAL STANDARDS",
        sec_03_label: "03 / FLEET CATALOGUE",
        sec_04_label: "04 / LIVE DELIVERY CHECK",
        sec_05_label: "05 / PARTNER REVIEWS",
        sec_06_label: "06 / RATE QUOTATION",
        sec_07_label: "07 / OPERATIONS HUB",
        founder_quote: "“Punctuality at the factory gate is never just an operational metric—it is our promise to keep every partner's production line moving without interruption.”",
        founder_attrib: "Operations Management · CV. Bagasmandiri",
        fleet_1_meta: "HEAVY LOGISTICS · 7 – 8 TONS",
        fleet_2_meta: "MEDIUM TRUCK · 2 – 2.5 TONS",
        fleet_3_meta: "LIGHT COMMERCIAL · 0.8 – 1 TON",

        wa_msg_hero: "Hello CV. Bagasmandiri, I would like to consult regarding B2B logistics and trucking services.",
        wa_msg_contact: "Hello CV. Bagasmandiri, I am interested in partnering for logistics services.",
        wa_msg_float: "Hello CV. Bagasmandiri, I would like to inquire about delivery schedules and fleet availability.",
        wa_rfq_intro: "Hello CV. Bagasmandiri,\n\nI would like to request a freight rate quotation with the following details:",
        wa_rfq_name: "Name / Company",
        wa_rfq_fleet: "Selected Fleet",
        wa_rfq_origin: "Origin (Loading)",
        wa_rfq_dest: "Destination (Unloading)",
        wa_rfq_notes: "Notes / Cargo",
        wa_rfq_outro: "Please provide unit availability and rate estimates. Thank you!"
    },

    zh: {
        meta_title: "CV. Bagasmandiri - 印尼B2B工业物流与卡车运输服务",
        meta_desc: "CV. Bagasmandiri 专注服务勿加泗、芝卡朗、卡拉旺、雅加达及周边工业园区的B2B物流、工厂货运及专业车队运输。",

        nav_subtitle: "工业物流与货运",
        nav_home: "首页",
        nav_about: "关于我们",
        nav_advantages: "核心优势",
        nav_fleet: "专业车队",
        nav_tracking: "运单查询",
        nav_tracking_mobile: "送货单状态查询",
        nav_testimonials: "客户评价",
        nav_testimonials_mobile: "企业客户评价",
        nav_rfq: "获取报价",
        nav_contact: "联系我们",

        hero_badge: "B2B 工业物流与卡车运输专家",
        hero_title: "值得信赖的工业运输与供应链解决方案",
        hero_desc: "自2015年成立以来，CV. Bagasmandiri 持续为知名制造及汽车行业企业提供安全、高效、准时的区域物流运输服务。",
        hero_cta_wa: "WhatsApp 立即咨询",
        hero_cta_rfq: "获取运费报价",
        hero_cta_pdf: "下载公司简介 (PDF)",

        stat_exp_label: "年工业物流运营经验",
        stat_ontime_label: "准时送达率 (JIT 准时制)",
        stat_kir_label: "车队通过官方安全年检 (KIR)",
        stat_incident_val: "零事故",
        stat_incident_label: "重大安全事故记录",

        about_title: "企业历程与简介",
        about_p1: "CV. Bagasmandiri 成立于2015年，深耕B2B物流、工业运输与专业卡车配送领域。凭借超过10年的企业货物及零部件运输经验，我们赢得了众多大型汽车与制造业客户的长期信赖。",
        about_p2: "我们依托齐全的车队配置与敬业的运营团队，致力于为客户提供安全、准时、高效的工业配送服务。",
        legal_title: "企业正规经营资质",
        legal_nib: "印尼商业登记号 (NIB)",
        vision_label: "企业愿景",
        vision_text: "“成为印度尼西亚值得信赖的物流与运输企业，为每一位客户提供安全、准时、专业且卓越的物流服务。”",
        mission_label: "企业使命",
        mission_1: "提供快速、安全、高效的工业货物配送服务。",
        mission_2: "以稳定的高品质服务赢得客户信任，建立长期合作伙伴关系。",
        mission_3: "配备保养良好、现代化且符合工业配送需求的专业车队。",
        mission_4: "以可靠的物流解决方案助力客户业务持续增长。",
        mission_5: "成为企业分销与供应链管理领域值得信赖的战略合作伙伴。",

        adv_eyebrow: "服务承诺",
        adv_title: "为什么选择 CV. Bagasmandiri？",
        adv_1_title: "JIT 准时制精准配送",
        adv_1_desc: "全面配合 <i>Just-In-Time (JIT)</i> 生产节拍，保障制造工厂产线不间断顺畅运转。",
        adv_2_title: "工厂 EHS 安全规范",
        adv_2_desc: "司机均经过专业培训，在工业园区装卸作业时严格遵守安全规程并穿戴全套劳保用品 (PPE)。",
        adv_3_title: "车况优良并通过 KIR 年检",
        adv_3_desc: "定期执行专业技术检测与维护，确保车辆时刻保持最佳路况，胜任高频次运输任务。",
        adv_4_title: "工业走廊路线专家",
        adv_4_desc: "熟知芝卡朗 (Cikarang)、卡拉旺 (Karawang)、芝比通 (Cibitung) 及大雅加达工业园区间的高效运输路线。",

        fleet_title: "服务与可用车队",
        fleet_subtitle: "专业承接企业货物与零部件运输、工业园区厂对厂配送及区域B2B整车货运。",
        fleet_area: "📍 核心服务区域：勿加泗 (Bekasi)、卡拉旺 (Karawang)、雅加达 (Jakarta) 及周边工业区",
        spec_dim_label: "参考货厢尺寸：",
        spec_cap_label: "额定载重：",
        spec_door_label: "开门方式：",

        fleet_1_tag: "重型干线物流",
        fleet_1_title: "CDD 加长飞翼厢式货车 (Wingbox)",
        fleet_1_desc: "大容量车厢搭配灵活的双侧飞翼开启设计，非常适合高频次区域工业物流及托盘货物快速装卸。",
        fleet_1_cap: "最高 7 – 8 吨",
        fleet_1_door: "全飞翼车厢（左右两侧展开）",

        fleet_2_tag: "中型厢式货车",
        fleet_2_title: "中型封闭厢式货车 (Engkel Box)",
        fleet_2_desc: "全封闭式货厢，专为工厂原材料及零部件运输打造，在工业路线行驶途中全方位防雨防尘。",
        fleet_2_cap: "最高 2 – 2.5 吨",
        fleet_2_door: "封闭式后开门货厢",

        fleet_3_tag: "轻型商用车",
        fleet_3_title: "小型厢式货车与面包车 (Pickup & Blindvan)",
        fleet_3_desc: "机动灵活的轻型商用车队，专为市区繁忙路段或工业园区内的小批量紧急零部件补货配送而设。",
        fleet_3_cap: "最高 800 公斤 – 1 吨",
        fleet_3_door: "后开门及侧滑门设计",

        track_eyebrow: "实时查询",
        track_title: "送货单 (SJ / DO) 运输状态查询",
        track_desc: "输入您的送货单号 (Surat Jalan) 或 DO 参考编号，快速查询在途运营车辆状态。",
        track_placeholder: "例如：BM-2026-089 或 80154",
        track_btn: "查询状态",
        track_res_sj: "送货单号 (SJ)：",
        track_res_badge: "运输中",
        track_res_fleet_label: "承运车辆：",
        track_res_route_label: "运输路线：",
        track_res_route_val: "MM2100 工业区 → 卡拉旺 KIIC 工业区",
        track_res_status_label: "当前状态：",
        track_res_status_val: "货物正按 JIT 计划正常运输中。如需协调工厂卸货月台，请通过 WhatsApp 联系调度员。",

        testi_eyebrow: "客户口碑",
        testi_title: "工业合作伙伴的评价与信赖",
        testi_subtitle: "以日复一日的专业运营服务，赢得供应链与制造业管理团队的高度认可。",
        testi_1_quote: "“从芝卡朗到卡拉旺的一级零部件运输班次非常稳定。司机在我们工厂装货时严格遵守安全规程并规范佩戴劳保用品。”",
        testi_1_role: "物流部门主管 (Logistics Section Head)",
        testi_1_company: "汽车零部件制造企业",
        testi_2_quote: "“CDD 加长飞翼车始终保持洁净和良好车况，有效保护了我们的托盘零部件免受恶劣天气和道路扬尘影响。”",
        testi_2_role: "供应链协调员 (Supply Chain Coordinator)",
        testi_2_company: "工业机械装配制造厂",
        testi_3_quote: "“合同报价响应迅速，当我们在工业园区之间急需临时增派车辆执行紧急补货时，配合非常灵活。”",
        testi_3_role: "工厂运营负责人 (Plant Operations Lead)",
        testi_3_company: "大雅加达区域物流分销商",

        rfq_eyebrow: "快速报价",
        rfq_title: "申请工业物流运费估算",
        rfq_subtitle: "请填写您的工业配送路线需求。报价信息将自动登记，并直连我们的官方运营 WhatsApp。",
        rfq_name_label: "公司名称 / 联系人 *",
        rfq_name_ph: "例如：XX有限公司 / 张先生",
        rfq_fleet_label: "选择车型 *",
        rfq_opt_1: "CDD 加长飞翼厢式货车 (Wingbox)",
        rfq_opt_2: "中型封闭厢式货车 (Engkel Box)",
        rfq_opt_3: "小型厢式货车与面包车 (Pickup & Blindvan)",
        rfq_opt_4: "需要专业车型推荐",
        rfq_origin_label: "装货起点 (Origin) *",
        rfq_origin_ph: "例如：芝卡朗 MM2100 工业园区",
        rfq_dest_label: "卸货终点 (Destination) *",
        rfq_dest_ph: "例如：西卡拉旺 KIIC 工业园区",
        rfq_notes_label: "补充说明 / 货物类型",
        rfq_notes_ph: "例如：托盘装汽车零部件，预计每周 2 车次",
        rfq_submit_btn: "通过 WhatsApp 发送报价申请",
        rfq_submitting: "正在登记报价请求...",

        clients_title: "深受众多知名制造与汽车企业信赖",

        contact_title: "开启与我们的合作",
        contact_desc: "需要年度合约运价方案或查询路线运力？欢迎随时联系我们的行政与运营团队。",
        contact_phone_label: "办公电话",
        contact_wa_label: "商务 WhatsApp",
        contact_wa_alt: "备用号码：",
        contact_email_label: "官方邮箱",
        contact_office_label: "运营办公室地址",
        contact_review_badge: "Google 商家认证好评",
        contact_maps_btn: "📍 在 Google 地图中查看路线",
        contact_wa_btn: "通过 WhatsApp 联系（快速响应）",

        footer_copyright: "© 2026 CV. Bagasmandiri. 保留所有权利。",
        float_wa: "WhatsApp 咨询",

        fleet_filter_all: "全部车型",
        fleet_filter_heavy: "重型 (飞翼车)",
        fleet_filter_medium: "中型 (厢式车)",
        fleet_filter_light: "轻型 (小型车)",
        fleet_tap_detail: "点击查看详细规格",
        fleet_modal_ideal_label: "适用货物类型：",
        fleet_1_ideal: "托盘装汽车零部件、大批量工厂原材料、工业园区高频次干线配送。",
        fleet_2_ideal: "机械设备配件、箱装/木箱制造产品、需防雨防尘的工业物资。",
        fleet_3_ideal: "紧急 JIT 产线补货零部件、小批量配件及市区密集区域快速配送。",
        fleet_modal_cta: "选择此车型并获取报价",
        fleet_modal_close: "关闭",
        track_found_btn: "已查到状态",
        rfq_sent_btn: "已记录 · 正在打开 WhatsApp",
        reduced_motion_label: "减少动态效果",

        hero_eyebrow_editorial: "始于 2015 · 印尼 B2B 工业陆运专家",
        hero_title_editorial: "深受跨国制造企业信赖，深耕印尼核心工业走廊。",
        hero_desc_editorial: "自2015年起，CV. Bagasmandiri 专注为扎根勿加泗、芝卡朗、卡拉旺及雅加达工业园区的日本、韩国与中国外资制造及汽车工厂提供可靠的厂对厂陆路货运服务。",
        globe_badge: "跨国企业服务标准 · 印尼本土工业陆运",
        globe_caption_title: "跨国制造客户标准 → 西爪哇工业枢纽",
        globe_caption_sub: "日本 · 韩国 · 中国企业 → 芝卡朗、卡拉旺与雅加达",
        globe_drag_hint: "拖动旋转地球",
        sec_01_label: "01 / 企业历程与承诺",
        sec_02_label: "02 / 运营标准体系",
        sec_03_label: "03 / 专业车队规格",
        sec_04_label: "04 / 送货单状态查询",
        sec_05_label: "05 / 合作伙伴评价",
        sec_06_label: "06 / 运费报价申请",
        sec_07_label: "07 / 运营中心联络",
        founder_quote: "“准时抵达工厂月台绝不仅仅是一项运营指标——更是我们保障每一位合作伙伴产线不间断运转的郑重承诺。”",
        founder_attrib: "运营管理团队 · CV. Bagasmandiri",
        fleet_1_meta: "重型干线物流 · 7 – 8 吨",
        fleet_2_meta: "中型厢式货车 · 2 – 2.5 吨",
        fleet_3_meta: "轻型商用车 · 0.8 – 1 吨",

        wa_msg_hero: "您好 CV. Bagasmandiri，我想咨询 B2B 工业物流与卡车运输服务。",
        wa_msg_contact: "您好 CV. Bagasmandiri，我希望进一步洽谈物流运输合作事宜。",
        wa_msg_float: "您好 CV. Bagasmandiri，我想咨询运输排期与可用车辆情况。",
        wa_rfq_intro: "您好 CV. Bagasmandiri，\n\n我想申请物流运输报价，具体信息如下：",
        wa_rfq_name: "姓名 / 公司名称",
        wa_rfq_fleet: "意向车型",
        wa_rfq_origin: "装货起点",
        wa_rfq_dest: "卸货终点",
        wa_rfq_notes: "备注 / 货物类型",
        wa_rfq_outro: "请告知车辆排期与参考运费，谢谢！"
    },

    ja: {
        meta_title: "CV. Bagasmandiri - インドネシアB2B産業物流・トラック輸送サービス",
        meta_desc: "CV. Bagasmandiriは、ブカシ・チカラン・カラワン・ジャカルタ周辺の工業団地向けに安全かつ定時性の高いB2B物流・トラック輸送を提供しています。",

        nav_subtitle: "産業物流・トラック輸送",
        nav_home: "ホーム",
        nav_about: "会社概要",
        nav_advantages: "当社の強み",
        nav_fleet: "保有車両",
        nav_tracking: "配送照会",
        nav_tracking_mobile: "納品書・配送状況照会",
        nav_testimonials: "導入事例",
        nav_testimonials_mobile: "取引先の声",
        nav_rfq: "お見積り",
        nav_contact: "お問い合わせ",

        hero_badge: "B2B 産業物流・トラック輸送スペシャリスト",
        hero_title: "信頼の産業輸送＆サプライチェーンソリューション",
        hero_desc: "2015年設立のCV. Bagasmandiriは、大手製造業・自動車関連企業様向けに、安全・高効率・時間厳守の地域物流ソリューションを提供しております。",
        hero_cta_wa: "WhatsAppでお問い合わせ",
        hero_cta_rfq: "運賃のお見積り依頼",
        hero_cta_pdf: "会社案内 (PDF) ダウンロード",

        stat_exp_label: "年以上の物流実績",
        stat_ontime_label: "定時納入率 (JIT対応)",
        stat_kir_label: "KIR定期車両検査合格済み",
        stat_incident_val: "ゼロ",
        stat_incident_label: "重大事故発生件数",

        about_title: "沿革・会社概要",
        about_p1: "CV. Bagasmandiriは2015年に設立され、B2B物流・輸送・トラック運送事業を展開しております。10年以上にわたる工場貨物および部品輸送の実績により、自動車・製造業界の多くの大手企業様から厚い信頼をいただいております。",
        about_p2: "充実した車両ラインナップと経験豊富な運行管理チームにより、安全で時間厳守、かつ効率的な輸送サービスの提供に全力を尽くしております。",
        legal_title: "法人登録・公的許認可情報",
        legal_nib: "事業基本番号 (NIB)",
        vision_label: "企業ビジョン",
        vision_text: "「インドネシアにおいて最も信頼される物流・輸送企業となり、すべてのお客様へ安全・定時・プロフェッショナルな最高品質のサービスを提供いたします。」",
        mission_label: "企業ミッション",
        mission_1: "迅速・安全・効率的な貨物輸送サービスを提供すること。",
        mission_2: "高品質なサービスを通じてお客様との厚い信頼と長期的なパートナーシップを築くこと。",
        mission_3: "適切に整備された最新の車両を、お客様の配送ニーズに合わせて提供すること。",
        mission_4: "信頼性の高い物流ソリューションでお客様の事業成長を支援すること。",
        mission_5: "企業の配送およびサプライチェーンを支える戦略的パートナーであり続けること。",

        adv_eyebrow: "サービスへのこだわり",
        adv_title: "CV. Bagasmandiri が選ばれる理由",
        adv_1_title: "JIT 定時納入の徹底",
        adv_1_desc: "<i>Just-In-Time (JIT)</i> 生産体制に対応し、製造ラインの稼働を止めない高精度なスケジュール運行を実現します。",
        adv_2_title: "工場安全衛生 (HSE) 基準の順守",
        adv_2_desc: "教育を受けた専任ドライバーが、工業団地内での荷役作業時に保護具 (PPE) 着用および安全規律を徹底します。",
        adv_3_title: "万全な車両整備＆KIR認証",
        adv_3_desc: "定期的な点検・整備により常に良好な車両状態を維持し、高頻度の工場間輸送にも安定対応いたします。",
        adv_4_title: "工業団地ルートに精通",
        adv_4_desc: "チカラン、カラワン、チビトゥン、ジャボデタベック圏の主要工業団地を結ぶ最適ルートを熟知しております。",

        fleet_title: "サービス・保有車両一覧",
        fleet_subtitle: "企業向け製品・部品輸送、工業団地間の工場配送、地域B2Bチャーター便に幅広く対応いたします。",
        fleet_area: "📍 主な対応エリア：ブカシ、カラワン、ジャカルタおよび周辺工業団地",
        spec_dim_label: "荷台寸法 (目安)：",
        spec_cap_label: "最大積載量：",
        spec_door_label: "荷台アクセス：",

        fleet_1_tag: "大型・幹線物流",
        fleet_1_title: "CDD ロング・ウイング車 (Wingbox)",
        fleet_1_desc: "左右両面から開閉できる大容量ウイング車。フォークリフトでのパレット荷役や高頻度な工業団地間輸送に最適です。",
        fleet_1_cap: "最大 7 ～ 8 トン",
        fleet_1_door: "フルウイング（左右両面開閉）",

        fleet_2_tag: "中型トラック",
        fleet_2_title: "中型アルミバン (Engkel Box)",
        fleet_2_desc: "密閉型ボックス構造により、工場資材や精密部品を雨風・粉塵から確実に保護しながら輸送いたします。",
        fleet_2_cap: "最大 2 ～ 2.5 トン",
        fleet_2_door: "密閉型リア観音扉",

        fleet_3_tag: "軽商用・緊急便",
        fleet_3_title: "小型ボックス車・バン (Pickup & Blindvan)",
        fleet_3_desc: "小回りの利く機動力を活かし、市街地や工業団地内への小口・緊急部品配送に迅速に対応いたします。",
        fleet_3_cap: "最大 800kg ～ 1 トン",
        fleet_3_door: "リアゲート＆サイドスライドドア",

        track_eyebrow: "リアルタイム照会",
        track_title: "納品書 (SJ / DO) 配送ステータス照会",
        track_desc: "納品書番号 (Surat Jalan) またはDO参照番号を入力すると、運行中車両のステータスを迅速にご確認いただけます。",
        track_placeholder: "例：BM-2026-089 または 80154",
        track_btn: "状況を照会",
        track_res_sj: "納品書番号 (SJ)：",
        track_res_badge: "配送中",
        track_res_fleet_label: "配車車両：",
        track_res_route_label: "運行ルート：",
        track_res_route_val: "MM2100 工業団地 → カラワン KIIC 工業団地",
        track_res_status_label: "運行状況：",
        track_res_status_val: "JITスケジュール通りに運行中です。工場荷降ろしバースの調整はWhatsApp配車担当までご連絡ください。",

        testi_eyebrow: "導入実績・お客様の声",
        testi_title: "産業パートナー様からの評価と信頼",
        testi_subtitle: "日々の誠実な運行管理により、サプライチェーンおよび製造現場のご担当者様より高い評価をいただいております。",
        testi_1_quote: "「チカランからカラワンへのTier-1部品輸送が非常に安定しています。ドライバーの保護具着用や工場内HSEルールの順守意識が高く安心できます。」",
        testi_1_role: "物流部門課長 (Logistics Section Head)",
        testi_1_company: "自動車部品製造メーカー",
        testi_2_quote: "「CDDロング・ウイング車は常に清潔で整備状態が良好です。パレット積みの部品貨物を雨や道路の埃からしっかり守ってくれます。」",
        testi_2_role: "サプライチェーン担当者 (Supply Chain Coordinator)",
        testi_2_company: "産業機械組立工場",
        testi_3_quote: "「契約見積りの対応が迅速で、工業団地間の緊急増便が必要になった際も柔軟に車両を手配してくれるため大変助かっています。」",
        testi_3_role: "工場運営責任者 (Plant Operations Lead)",
        testi_3_company: "ジャボデタベック地域物流企業",

        rfq_eyebrow: "スピード見積り",
        rfq_title: "輸送運賃のお見積り依頼",
        rfq_subtitle: "ご希望の工業輸送ルートをご入力ください。内容は自動記録され、当社公式運行管理WhatsAppへ直接送信されます。",
        rfq_name_label: "貴社名 / ご担当者様名 *",
        rfq_name_ph: "例：PT. 〇〇 / 山田様",
        rfq_fleet_label: "ご希望の車種 *",
        rfq_opt_1: "CDD ロング・ウイング車 (Wingbox)",
        rfq_opt_2: "中型アルミバン (Engkel Box)",
        rfq_opt_3: "小型ボックス車・バン (Pickup & Blindvan)",
        rfq_opt_4: "最適な車種の提案を希望",
        rfq_origin_label: "積地 (Origin) *",
        rfq_origin_ph: "例：チカラン MM2100 工業団地",
        rfq_dest_label: "卸地 (Destination) *",
        rfq_dest_ph: "例：西カラワン KIIC 工業団地",
        rfq_notes_label: "備考 / 貨物内容",
        rfq_notes_ph: "例：パレット積み自動車部品、週2便予定",
        rfq_submit_btn: "WhatsAppで見積り依頼を送信",
        rfq_submitting: "見積り内容を記録中...",

        clients_title: "大手製造・自動車関連企業様との豊富な取引実績",

        contact_title: "まずはお気軽にご相談ください",
        contact_desc: "定期契約のお見積りや配車・ルートの空き状況など、当社管理・運行チームまでお問い合わせください。",
        contact_phone_label: "代表電話",
        contact_wa_label: "法人向け WhatsApp",
        contact_wa_alt: "予備連絡先：",
        contact_email_label: "公式メールアドレス",
        contact_office_label: "運行管理オフィス",
        contact_review_badge: "Google ビジネス認証済みレビュー",
        contact_maps_btn: "📍 Google マップでルートを確認",
        contact_wa_btn: "WhatsAppで相談する（迅速対応）",

        footer_copyright: "© 2026 CV. Bagasmandiri. All Rights Reserved.",
        float_wa: "WhatsApp相談",

        fleet_filter_all: "すべての車両",
        fleet_filter_heavy: "大型 (ウイング)",
        fleet_filter_medium: "中型 (アルミバン)",
        fleet_filter_light: "軽商用 (小型バン)",
        fleet_tap_detail: "タップして詳細・仕様を見る",
        fleet_modal_ideal_label: "推奨貨物：",
        fleet_1_ideal: "パレット積み自動車部品、大口工場原材料、工業団地間の高頻度幹線輸送。",
        fleet_2_ideal: "機械部品、段ボール・木箱梱包製品、雨風・粉塵対策が必要な資材。",
        fleet_3_ideal: "緊急JIT部品補充、小口パーツ、市街地・狭小エリアへの迅速配送。",
        fleet_modal_cta: "この車種を選んで見積りを依頼",
        fleet_modal_close: "閉じる",
        track_found_btn: "状況を確認済み",
        rfq_sent_btn: "送信完了・WhatsAppを起動中",
        reduced_motion_label: "視差効果を減らす",

        hero_eyebrow_editorial: "2015年設立 · B2B 産業トラック輸送",
        hero_title_editorial: "世界の製造業に選ばれ、インドネシア工業回廊を支える。",
        hero_desc_editorial: "2015年の創業以来、CV. Bagasmandiriはブカシ・チカラン・カラワン・ジャカルタ工業団地に進出する日系・韓国系・中国系の製造・自動車企業様向けに、定時性の高い工場間陸上輸送を提供しています。",
        globe_badge: "グローバル製造基準 · インドネシア国内工場間輸送",
        globe_caption_title: "多国籍製造パートナー → 西ジャワ工業ハブ",
        globe_caption_sub: "日本・韓国・中国系工場 → チカラン・カラワン・ジャカルタ",
        globe_drag_hint: "ドラッグで回転",
        sec_01_label: "01 / 沿革とコミットメント",
        sec_02_label: "02 / 運行管理基準",
        sec_03_label: "03 / 保有車両カタログ",
        sec_04_label: "04 / 納品書ステータス照会",
        sec_05_label: "05 / 取引先様の声",
        sec_06_label: "06 / 運賃お見積り依頼",
        sec_07_label: "07 / 運行拠点・お問い合わせ",
        founder_quote: "「工場ゲートへの定時到着は単なる目標ではなく、お客様の製造ラインを止めないための揺るぎない約束です。」",
        founder_attrib: "運行管理マネジメント · CV. Bagasmandiri",
        fleet_1_meta: "大型幹線物流 · 最大 7 ～ 8 トン",
        fleet_2_meta: "中型アルミバン · 最大 2 ～ 2.5 トン",
        fleet_3_meta: "軽商用緊急便 · 最大 0.8 ～ 1 トン",

        wa_msg_hero: "こんにちは、CV. Bagasmandiri様。B2B物流・トラック輸送サービスについて相談したいです。",
        wa_msg_contact: "こんにちは、CV. Bagasmandiri様。物流サービスの取引・提携についてお問い合わせいたします。",
        wa_msg_float: "こんにちは、CV. Bagasmandiri様。配車スケジュールと車両の空き状況を確認したいです。",
        wa_rfq_intro: "こんにちは、CV. Bagasmandiri様。\n\n以下の内容にて輸送運賃のお見積りをお願いいたしたく存じます：",
        wa_rfq_name: "貴社名 / ご担当者名",
        wa_rfq_fleet: "希望車種",
        wa_rfq_origin: "積地 (Origin)",
        wa_rfq_dest: "卸地 (Destination)",
        wa_rfq_notes: "備考 / 貨物内容",
        wa_rfq_outro: "配車可否とお見積り金額をご案内いただけますと幸いです。よろしくお願いいたします。"
    },

    ko: {
        meta_title: "CV. Bagasmandiri - 인도네시아 B2B 산업 물류 및 트럭 운송 서비스",
        meta_desc: "CV. Bagasmandiri는 브카시, 치카랑, 카라왕, 자카르타 인근 산업단지를 위한 안전하고 정시성 높은 B2B 물류 및 트럭 운송 서비스를 제공합니다.",

        nav_subtitle: "산업 물류 및 트럭 운송",
        nav_home: "홈",
        nav_about: "회사 소개",
        nav_advantages: "핵심 강점",
        nav_fleet: "보유 차량",
        nav_tracking: "배송 조회",
        nav_tracking_mobile: "납품서 배송 상태 조회",
        nav_testimonials: "고객 후기",
        nav_testimonials_mobile: "기업 고객 후기",
        nav_rfq: "견적 문의",
        nav_contact: "문의하기",

        hero_badge: "B2B 산업 물류 및 트럭 운송 전문기업",
        hero_title: "신뢰할 수 있는 산업 운송 및 공급망 솔루션",
        hero_desc: "2015년 설립된 CV. Bagasmandiri는 주요 제조 및 자동차 산업 고객사를 위해 안전하고 효율적이며 정시성이 검증된 지역 물류 솔루션을 제공합니다.",
        hero_cta_wa: "WhatsApp으로 문의하기",
        hero_cta_rfq: "운임 견적 요청",
        hero_cta_pdf: "회사소개서 (PDF) 다운로드",

        stat_exp_label: "년 이상의 물류 운영 경력",
        stat_ontime_label: "정시 납품률 (On-Time JIT)",
        stat_kir_label: "KIR 정기 안전검사 합격 차량",
        stat_incident_val: "Zero",
        stat_incident_label: "중대 안전사고 발생 기록",

        about_title: "회사 연혁 및 소개",
        about_p1: "CV. Bagasmandiri는 2015년 설립되어 B2B 물류, 화물 운송 및 트럭킹 사업을 전문으로 수행하고 있습니다. 10년 이상의 기업 화물 및 부품 운송 경험을 바탕으로 자동차 및 제조 분야의 유수 대기업들로부터 신뢰를 받고 있습니다.",
        about_p2: "체계적으로 관리되는 다양한 차종과 헌신적인 운영팀을 통해 안전하고 정확하며 효율적인 운송 서비스를 제공할 것을 약속드립니다.",
        legal_title: "공식 기업 등록 정보",
        legal_nib: "인도네시아 사업자등록번호 (NIB)",
        vision_label: "비전 (VISION)",
        vision_text: "\"모든 고객에게 안전하고 정시성이 보장된 전문적인 최상의 서비스를 제공하는 인도네시아 최고의 신뢰받는 물류·운송 기업이 되는 것입니다.\"",
        mission_label: "미션 (MISSION)",
        mission_1: "신속하고 안전하며 효율적인 화물 운송 서비스를 제공합니다.",
        mission_2: "일관된 고품질 서비스를 통해 고객과의 깊은 신뢰와 장기적인 파트너십을 구축합니다.",
        mission_3: "산업 유통 환경에 최적화된 최신 정비 차량을 안정적으로 공급합니다.",
        mission_4: "신뢰할 수 있는 물류 솔루션으로 고객사의 지속적인 비즈니스 성장을 지원합니다.",
        mission_5: "기업의 유통 및 공급망(Supply Chain) 운영을 책임지는 전략적 파트너로 자리매김합니다.",

        adv_eyebrow: "서비스 약속",
        adv_title: "왜 CV. Bagasmandiri를 선택해야 할까요?",
        adv_1_title: "JIT 정시 납품 준수",
        adv_1_desc: "<i>Just-In-Time (JIT)</i> 생산 일정에 완벽히 대응하여 제조 공장의 조립 라인이 중단 없이 가동되도록 지원합니다.",
        adv_2_title: "공장 산업안전(HSE) 기준 준수",
        adv_2_desc: "전문 교육을 이수한 운전기사가 산업단지 상·하차 작업 시 안전 규정과 개인보호장구(PPE) 착용을 철저히 준수합니다.",
        adv_3_title: "최상급 차량 관리 및 KIR 인증",
        adv_3_desc: "정기적인 예방 정비와 기술 점검을 통해 모든 차량이 집중 운행 일정에도 즉시 투입 가능한 최상의 상태를 유지합니다.",
        adv_4_title: "산업단지 노선 전문가",
        adv_4_desc: "치카랑, 카라왕, 치비퉁 및 자보데타벡(수도권) 주요 산업단지를 잇는 가장 효율적인 운송 노선을 완벽히 숙지하고 있습니다.",

        fleet_title: "서비스 및 보유 차량",
        fleet_subtitle: "기업 화물 및 부품 운송, 산업단지 간 공장 직송, 지역 B2B 트럭킹 서비스를 제공합니다.",
        fleet_area: "📍 주요 서비스 지역: 브카시(Bekasi), 카라왕(Karawang), 자카르타(Jakarta) 및 인근 산업단지",
        spec_dim_label: "예상 적재함 규격:",
        spec_cap_label: "최대 적재 중량:",
        spec_door_label: "개폐 방식:",

        fleet_1_tag: "대형 산업 물류",
        fleet_1_title: "CDD 롱 윙바디 트럭 (Wingbox)",
        fleet_1_desc: "양측면 개폐가 가능한 대용량 윙바디 차량으로, 팔레트 화물의 신속한 지게차 상·하차 및 고빈도 지역 산업 물류에 이상적입니다.",
        fleet_1_cap: "최대 7 – 8톤",
        fleet_1_door: "풀 윙바디 (좌·우 양측면 개폐)",

        fleet_2_tag: "중형 탑차",
        fleet_2_title: "중형 내장 탑차 (Engkel Box)",
        fleet_2_desc: "완전 밀폐형 탑차로 산업 노선 운행 중 악천후와 먼지로부터 공장 자재 및 정밀 부품을 안전하게 보호합니다.",
        fleet_2_cap: "최대 2 – 2.5톤",
        fleet_2_door: "밀폐형 후면 양문 도어",

        fleet_3_tag: "소형 상용차",
        fleet_3_title: "소형 탑차 및 밴 (Pickup Box & Blindvan)",
        fleet_3_desc: "도심 혼잡 구간이나 산업단지 내 긴급 소량 부품 납품에 최적화된 기동성 높은 상용 차량입니다.",
        fleet_3_cap: "최대 800kg – 1톤",
        fleet_3_door: "후면 도어 및 측면 슬라이딩 도어",

        track_eyebrow: "실시간 확인",
        track_title: "납품서 (SJ / DO) 배송 상태 조회",
        track_desc: "납품서 번호(Surat Jalan) 또는 DO 참조 번호를 입력하시면 운행 중인 차량의 상태를 빠르게 확인하실 수 있습니다.",
        track_placeholder: "예: BM-2026-089 또는 80154",
        track_btn: "상태 조회",
        track_res_sj: "납품서 번호(SJ):",
        track_res_badge: "운송 중",
        track_res_fleet_label: "배차 차량:",
        track_res_route_label: "운송 노선:",
        track_res_route_val: "MM2100 산업단지 → 카라왕 KIIC 산업단지",
        track_res_status_label: "운행 상태:",
        track_res_status_val: "JIT 일정에 맞춰 정상 운행 중입니다. 공장 하차 도크 조율은 WhatsApp 배차 담당자에게 문의해 주세요.",

        testi_eyebrow: "고객 신뢰",
        testi_title: "산업 파트너사의 후기 및 신뢰",
        testi_subtitle: "매일의 철저한 현장 운영을 통해 공급망 및 제조 분야 실무진으로부터 검증받은 서비스 품질입니다.",
        testi_1_quote: "\"치카랑에서 카라왕으로 이어지는 1차 협력사 부품 운송이 매우 안정적입니다. 운전기사들이 공장 상차 시 PPE 착용과 안전 규정을 철저히 지켜 신뢰가 갑니다.\"",
        testi_1_role: "물류팀장 (Logistics Section Head)",
        testi_1_company: "자동차 부품 제조기업",
        testi_2_quote: "\"CDD 롱 윙바디 차량이 항상 청결하고 잘 정비되어 있어, 팔레트 포장 부품 화물을 날씨와 도로 먼지로부터 안전하게 보호할 수 있습니다.\"",
        testi_2_role: "공급망 코디네이터 (Supply Chain Coordinator)",
        testi_2_company: "산업용 기계 조립 공장",
        testi_3_quote: "\"계약 견적 응답이 빠르고, 산업단지 간 긴급 물량으로 추가 차량이 급히 필요할 때도 매우 유연하게 대응해 주어 만족스럽습니다.\"",
        testi_3_role: "공장 운영 책임자 (Plant Operations Lead)",
        testi_3_company: "수도권 지역 물류 유통기업",

        rfq_eyebrow: "빠른 견적",
        rfq_title: "운송 운임 견적 요청",
        rfq_subtitle: "필요하신 산업 운송 노선 정보를 입력해 주세요. 요청 내역이 자동 기록되며 공식 운영팀 WhatsApp으로 바로 연결됩니다.",
        rfq_name_label: "회사명 / 담당자 성함 *",
        rfq_name_ph: "예: (주)OOO / 김OO 매니저",
        rfq_fleet_label: "희망 차량 선택 *",
        rfq_opt_1: "CDD 롱 윙바디 트럭 (Wingbox)",
        rfq_opt_2: "중형 내장 탑차 (Engkel Box)",
        rfq_opt_3: "소형 탑차 및 밴 (Pickup Box & Blindvan)",
        rfq_opt_4: "적합한 차량 추천 요청",
        rfq_origin_label: "상차지 (Origin) *",
        rfq_origin_ph: "예: 치카랑 MM2100 산업단지",
        rfq_dest_label: "하차지 (Destination) *",
        rfq_dest_ph: "예: 서카라왕 KIIC 산업단지",
        rfq_notes_label: "추가 요청사항 / 화물 종류",
        rfq_notes_ph: "예: 팔레트 적재 자동차 부품, 주 2회 운송 예정",
        rfq_submit_btn: "WhatsApp으로 견적 요청 보내기",
        rfq_submitting: "견적 요청 기록 중...",

        clients_title: "주요 글로벌 제조 및 자동차 기업이 신뢰하는 물류 파트너",

        contact_title: "지금 바로 파트너십을 시작하세요",
        contact_desc: "정기 운송 계약 견적이나 노선별 배차 가능 여부가 궁금하신가요? 운영 및 관리팀에 문의해 주세요.",
        contact_phone_label: "사무실 전화",
        contact_wa_label: "비즈니스 WhatsApp",
        contact_wa_alt: "예비 번호:",
        contact_email_label: "공식 이메일",
        contact_office_label: "운영 사무소",
        contact_review_badge: "Google 비즈니스 인증 리뷰",
        contact_maps_btn: "📍 Google 지도에서 경로 열기",
        contact_wa_btn: "WhatsApp으로 문의하기 (빠른 응답)",

        footer_copyright: "© 2026 CV. Bagasmandiri. All Rights Reserved.",
        float_wa: "WhatsApp 상담",

        fleet_filter_all: "전체 차량",
        fleet_filter_heavy: "대형 (윙바디)",
        fleet_filter_medium: "중형 (탑차)",
        fleet_filter_light: "소형 (픽업/밴)",
        fleet_tap_detail: "탭하여 상세 규격 보기",
        fleet_modal_ideal_label: "추천 화물:",
        fleet_1_ideal: "팔레트 적재 자동차 부품, 대량 공장 원자재, 산업단지 간 고빈도 정기 운송.",
        fleet_2_ideal: "기계 부품, 박스/목재 포장 제조 품목, 악천후 보호가 필요한 산업 자재.",
        fleet_3_ideal: "긴급 JIT 부품 보충, 소량 파츠, 도심 혼잡 구역 및 신속 직송 화물.",
        fleet_modal_cta: "이 차량 선택 및 견적 요청",
        fleet_modal_close: "닫기",
        track_found_btn: "조회 완료",
        rfq_sent_btn: "전송 완료 · WhatsApp 열기",
        reduced_motion_label: "동작 줄이기",

        hero_eyebrow_editorial: "2015년 설립 · B2B 산업 트럭 운송",
        hero_title_editorial: "글로벌 제조사가 신뢰하는 인도네시아 산업 물류 파트너.",
        hero_desc_editorial: "2015년부터 CV. Bagasmandiri는 브카시, 치카랑, 카라왕, 자카르타 산업단지에 진출한 한국·일본·중국계 제조 및 자동차 기업을 위해 정시성이 검증된 공장 간 육상 운송을 수행하고 있습니다.",
        globe_badge: "글로벌 고객사 기준 · 인도네시아 현지 공장 직송",
        globe_caption_title: "글로벌 제조 파트너 → 서자바 산업 허브",
        globe_caption_sub: "한국 · 일본 · 중국계 공장 → 치카랑·카라왕·자카르타",
        globe_drag_hint: "드래그하여 회전",
        sec_01_label: "01 / 기업 스토리 및 약속",
        sec_02_label: "02 / 현장 운영 기준",
        sec_03_label: "03 / 보유 차량 카탈로그",
        sec_04_label: "04 / 납품서 실시간 조회",
        sec_05_label: "05 / 파트너사 후기",
        sec_06_label: "06 / 운임 견적 요청",
        sec_07_label: "07 / 운영 허브 및 문의",
        founder_quote: "“공장 게이트 정시 도착은 단순한 운영 수치가 아닙니다. 모든 파트너사의 생산 라인이 멈추지 않도록 지키는 저희의 약속입니다.”",
        founder_attrib: "운영 관리팀 · CV. Bagasmandiri",
        fleet_1_meta: "대형 산업 물류 · 최대 7 – 8톤",
        fleet_2_meta: "중형 내장 탑차 · 최대 2 – 2.5톤",
        fleet_3_meta: "소형 상용차 · 최대 0.8 – 1톤",

        wa_msg_hero: "안녕하세요 CV. Bagasmandiri, B2B 물류 및 트럭 운송 서비스에 대해 상담하고 싶습니다.",
        wa_msg_contact: "안녕하세요 CV. Bagasmandiri, 물류 서비스 협력에 관심이 있어 연락드립니다.",
        wa_msg_float: "안녕하세요 CV. Bagasmandiri, 운송 일정 및 배차 가능 차량을 문의드립니다.",
        wa_rfq_intro: "안녕하세요 CV. Bagasmandiri,\n\n아래 내용으로 운송 운임 견적을 요청드립니다:",
        wa_rfq_name: "성함 / 회사명",
        wa_rfq_fleet: "희망 차량",
        wa_rfq_origin: "상차지 (Origin)",
        wa_rfq_dest: "하차지 (Destination)",
        wa_rfq_notes: "비고 / 화물 내용",
        wa_rfq_outro: "차량 배차 가능 여부 및 예상 운임 안내 부탁드립니다. 감사합니다!"
    }
};

const BM_WA_NUMBER = "6281211345055";
let bmCurrentLang = "id";

function bmGetTranslation(key, lang = bmCurrentLang) {
    const dict = BM_TRANSLATIONS[lang] || BM_TRANSLATIONS.id;
    return dict[key] !== undefined ? dict[key] : (BM_TRANSLATIONS.id[key] || "");
}

function bmCloseAllLangMenus() {
    document.querySelectorAll(".bm-lang-dropdown").forEach((wrap) => {
        const menu = wrap.querySelector(".bm-lang-menu");
        const btn = wrap.querySelector(".bm-lang-trigger");
        const chev = wrap.querySelector(".bm-lang-chevron");
        if (menu) menu.classList.remove("is-open");
        if (btn) btn.setAttribute("aria-expanded", "false");
        if (chev) chev.classList.remove("rotate-180");
    });
}

function bmSyncLangDropdownUI(lang) {
    const meta = BM_LANG_META[lang] || BM_LANG_META.id;

    document.querySelectorAll(".bm-lang-dropdown").forEach((wrap) => {
        const flagSlot = wrap.querySelector(".bm-lang-current-flag");
        const codeSlot = wrap.querySelector(".bm-lang-current-code");
        if (flagSlot) flagSlot.innerHTML = meta.flagSvg;
        if (codeSlot) codeSlot.textContent = meta.short;

        wrap.querySelectorAll(".bm-lang-option").forEach((optBtn) => {
            const isActive = optBtn.getAttribute("data-lang") === lang;
            optBtn.setAttribute("aria-selected", isActive ? "true" : "false");
            optBtn.classList.toggle("is-active", isActive);
            const checkIcon = optBtn.querySelector(".bm-lang-check");
            if (checkIcon) checkIcon.classList.toggle("opacity-0", !isActive);
        });
    });
}

function bmBuildLangDropdowns() {
    const langOrder = ["id", "en", "zh", "ja", "ko"];

    document.querySelectorAll(".bm-lang-dropdown").forEach((wrap) => {
        const menu = wrap.querySelector(".bm-lang-menu");
        const trigger = wrap.querySelector(".bm-lang-trigger");
        if (!menu || !trigger) return;

        // Populate options with crisp SVG flags so flags display identically on Windows, macOS, Android & iOS
        menu.innerHTML = langOrder.map((code, idx) => {
            const m = BM_LANG_META[code];
            return `
                <button type="button" role="option" data-lang="${code}" aria-selected="false" style="--i:${idx}"
                    class="bm-lang-option w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-full text-left text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-150">
                    <span class="flex items-center gap-2.5 min-w-0">
                        ${m.flagSvg}
                        <span class="truncate">${m.native}</span>
                    </span>
                    <svg class="bm-lang-check w-3.5 h-3.5 text-brandOrange shrink-0 opacity-0 transition-opacity duration-150" fill="none" stroke="currentColor" stroke-width="2.8" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                    </svg>
                </button>
            `;
        }).join("");

        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = menu.classList.contains("is-open");
            bmCloseAllLangMenus();

            // Close mobile nav drawer if open so menus never overlap
            const mobileMenu = document.getElementById("mobile-menu");
            if (mobileMenu && mobileMenu.classList.contains("is-open")) {
                mobileMenu.classList.remove("is-open");
                const menuBtn = document.getElementById("mobile-menu-btn");
                if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
            }

            if (!isOpen) {
                menu.classList.add("is-open");
                trigger.setAttribute("aria-expanded", "true");
                const chev = wrap.querySelector(".bm-lang-chevron");
                if (chev) chev.classList.add("rotate-180");
            }
        });

        menu.querySelectorAll(".bm-lang-option").forEach((optBtn) => {
            optBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                const chosenLang = optBtn.getAttribute("data-lang");
                bmApplyLanguage(chosenLang);
                bmCloseAllLangMenus();
            });
        });
    });

    document.addEventListener("click", () => bmCloseAllLangMenus());
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") bmCloseAllLangMenus();
    });
}

function bmApplyLanguage(lang) {
    if (!BM_TRANSLATIONS[lang]) lang = "id";
    bmCurrentLang = lang;

    // Update <html lang="..."> for accessibility & CJK font rules
    document.documentElement.lang = lang;
    localStorage.setItem("bm_preferred_lang", lang);

    // Update page title & meta description
    document.title = bmGetTranslation("meta_title", lang);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", bmGetTranslation("meta_desc", lang));

    // Update plain text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const val = bmGetTranslation(key, lang);
        if (val) el.textContent = val;
    });

    // Update HTML-containing elements (e.g., <i>Just-In-Time</i>)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        const val = bmGetTranslation(key, lang);
        if (val) el.innerHTML = val;
    });

    // Update input & textarea placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        const val = bmGetTranslation(key, lang);
        if (val) el.setAttribute("placeholder", val);
    });

    // Update WhatsApp links with localized pre-filled message
    document.querySelectorAll("[data-i18n-wa]").forEach((el) => {
        const key = el.getAttribute("data-i18n-wa");
        const msg = bmGetTranslation(key, lang);
        if (msg) {
            el.setAttribute("href", `https://wa.me/${BM_WA_NUMBER}?text=${encodeURIComponent(msg)}`);
        }
    });

    // Sync custom Liquid Glass dropdowns (desktop & mobile)
    bmSyncLangDropdownUI(lang);

    // Notify page scripts (e.g., live tracking card re-render)
    window.dispatchEvent(new CustomEvent("bmLanguageChanged", { detail: { lang } }));
}

function bmInitLanguage() {
    bmBuildLangDropdowns();

    const params = new URLSearchParams(window.location.search);
    const urlLang = (params.get("lang") || "").toLowerCase();
    const savedLang = localStorage.getItem("bm_preferred_lang");

    let initialLang = "id";
    if (urlLang && BM_TRANSLATIONS[urlLang]) {
        initialLang = urlLang;
    } else if (savedLang && BM_TRANSLATIONS[savedLang]) {
        initialLang = savedLang;
    }

    bmApplyLanguage(initialLang);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bmInitLanguage);
} else {
    bmInitLanguage();
}
