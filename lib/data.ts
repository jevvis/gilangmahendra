// Isi dari CV (bahasa Inggris), foto, dan catatan klien. Teks bahasa Indonesia adalah terjemahan pembuat situs.
export type L = { id: string; en: string }
const l = (id: string, en: string): L => ({ id, en })
const sama = (s: string): L => ({ id: s, en: s })

export const profile = {
  name: 'Gilang Mahendra Satya Wibowo',
  nick: 'Gilang',
  role: l('Public Relations & Marketing Communication', 'Public Relations & Marketing Communication'),
  email: 'gilangmsw@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gilang-mahendra-satya-wibowo-95604b329',
  city: l('Jakarta Timur', 'East Jakarta'),
  cv: '/CV_Gilang_Mahendra.pdf',
  year: '2026',
}

export const ui = {
  folio: l('portofolio', 'portfolio'),
  home: l('Beranda', 'Home'),
  about: l('Tentang', 'About'),
  edu: l('Pendidikan', 'Education'),
  work: l('Pengalaman', 'Experience'),
  org: l('Organisasi', 'Organization'),
  award: l('Prestasi', 'Awards'),
  skills: l('Keahlian', 'Skills'),
  contact: l('Kontak', 'Contact'),
  see: l('Lihat pengalaman', 'See my experience'),
  cv: l('Unduh CV', 'Download CV'),
  pdf: l('Simpan portofolio sebagai PDF', 'Save portfolio as PDF'),
  aboutTitle: l('Tentang Saya', 'About Me'),
  details: l('Data diri', 'Personal details'),
  lCampus: l('Kampus', 'Campus'),
  lGpa: l('IPK', 'GPA'),
  lCity: l('Domisili', 'Based in'),
  galleryTitle: l('Dokumentasi Kegiatan', 'Activity Documentation'),
  certTitle: l('Sertifikat', 'Certificates'),
  open: l('Ketuk untuk memperbesar', 'Tap to enlarge'),
  eduTitle: l('Pendidikan', 'Education'),
  toc: l('Daftar Isi', 'Contents'),
  workTitle: l('Pengalaman Kerja', 'Work Experience'),
  orgTitle: l('Organisasi & Kepanitiaan', 'Organization & Committees'),
  awardTitle: l('Prestasi & Pelatihan', 'Achievements & Training'),
  achievements: l('Prestasi', 'Achievements'),
  training: l('Pelatihan', 'Training'),
  volunteer: l('Kerelawanan', 'Volunteering'),
  skillTitle: l('Keahlian', 'Skills'),
  technical: l('Keahlian teknis', 'Technical skills'),
  personal: l('Keahlian personal', 'Personal skills'),
  software: l('Perangkat lunak', 'Software'),
  language: l('Bahasa', 'Languages'),
  connect: l('Mari terhubung!', "Let's connect!"),
  invite: l('Ada peluang di bidang PR, komunikasi pemasaran, atau brand? Sapa saya lewat salah satu ini.', 'Have an opening in PR, marketing communication, or brand work? Reach me through any of these.'),
  up: l('Kembali ke atas', 'Back to top'),
  hello: l('Halo, saya', "Hi, I'm"),
  say: l('Mari ngobrol.', "Let's talk."),
}

export const bio = l(
  'Mahasiswa Marketing Communication di BINUS University dengan pengalaman sebagai asisten lab Public Relations, di manajemen acara, dan organisasi mahasiswa. Pernah mewakili kampus dalam program kolaborasi dan kompetisi inovasi mahasiswa ASEAN. Terampil berkomunikasi, berbicara di depan umum, serta mengoordinasikan acara dan logistik.',
  'Marketing Communication undergraduate at BINUS University with experience as a Public Relations lab assistant, in event management, and in student organizations. Has represented the university in an ASEAN student collaboration and innovation competition. Skilled in communication, public speaking, and event coordination and logistics.',
)
export const goal = l(
  'Berkomitmen membangun karier di Public Relations, Marketing Communication, dan Brand Communication, serta terbuka untuk peluang lain yang relevan.',
  'Committed to building a career in Public Relations, Marketing Communication, and Brand Communication, and open to other relevant opportunities.',
)
export const facts = [l('IPK 3,59', 'GPA 3.59'), l('Asisten Lab PR', 'PR Lab Assistant'), l('Delegasi Indonesia di Thailand', 'Indonesian delegate in Thailand')]
export const tickers = [l('Public Relations', 'Public Relations'), l('Marketing Communication', 'Marketing Communication'), l('Brand Communication', 'Brand Communication'), l('Manajemen Acara', 'Event Management')]

export const education = [
  {
    at: 'BINUS University, Jakarta',
    what: l('S1 Marketing Communication', "Bachelor's Degree in Marketing Communication"),
    when: l('2024 – sekarang', '2024 – present'),
    score: { value: l('3,59', '3.59'), label: l('IPK dari 4,00', 'GPA of 4.00') },
    note: l('Aktif di organisasi mahasiswa HIMMCOMM serta program pertukaran internasional dan kompetisi.', 'Active in the HIMMCOMM student organization and in international exchange and competition programs.'),
  },
  {
    at: 'SMA Diponegoro 1 Jakarta Timur',
    what: l('Jurusan IPS', 'Social Sciences Track'),
    when: sama('2021 – 2024'),
    score: { value: l('93,00', '93.00'), label: l('Nilai dari 99,00', 'Score of 99.00') },
    note: l('Peringkat 2 nilai ujian terbaik kelas 12 IPS, tahun ajaran 2023/2024.', 'Ranked 2nd for best Grade 12 exam scores, Social Sciences, 2023/2024.'),
  },
]

export const toc: { id: string; t: L }[] = [
  { id: 'pengalaman', t: ui.workTitle },
  { id: 'organisasi', t: ui.orgTitle },
  { id: 'prestasi', t: ui.awardTitle },
  { id: 'keahlian', t: ui.skillTitle },
]

export const work = {
  role: l('Asisten Lab PR Marketing Communication (paruh waktu)', 'Marketing Communication PR Lab Assistant (part-time)'),
  at: 'BINUS University, Jakarta',
  when: l('Februari 2026 – sekarang', 'February 2026 – present'),
  photo: 'aslab',
  numbers: [
    { n: '2', t: l('kelas praktikum per semester', 'practicum classes per semester') },
    { n: '40–50', t: l('mahasiswa', 'students') },
  ],
  points: [
    l('Mengajar dan memfasilitasi kelas praktikum: penyampaian materi dan diskusi interaktif.', 'Taught and facilitated practicum classes: material delivery and interactive discussions.'),
    l('Membimbing mahasiswa secara individu dan kelompok, dengan pendekatan personal bagi yang kurang aktif.', 'Mentored students individually and in groups, with a personal approach for those with low participation.'),
    l('Berkoordinasi rutin dengan sesama pengajar untuk menyamakan materi, metode, dan penilaian.', 'Coordinated regularly with fellow instructors to align materials, methods, and assessments.'),
    l('Menjaga performa mengajar secara konsisten selama satu semester dan masih aktif sampai kini.', 'Maintained consistent teaching performance through a semester and remains active today.'),
  ],
}

export const orgs = [
  {
    name: 'P2A Thailand, Rangsit University',
    role: l('Delegasi Indonesia', 'Indonesian Delegate'),
    when: l('Juli 2026', 'July 2026'),
    photo: 'p2a',
    points: [
      l('Mempelajari bahasa dan budaya Thailand, termasuk seni tradisional Pla Taphian, dalam program lima hari.', 'Studied Thai language and culture, including the traditional art of Pla Taphian, in a five-day program.'),
      l('Berdiskusi dan berkolaborasi dengan mahasiswa Hubungan Internasional tentang penerapan SDGs.', 'Discussed and collaborated with International Relations students on implementing the SDGs.'),
      l('Membangun jejaring dengan mahasiswa internasional dari Thailand.', 'Built a network with international students from Thailand.'),
    ],
  },
  {
    name: 'Main Yuk!, Jakarta',
    role: l('Koordinator Logistik', 'Logistics Coordinator'),
    when: l('Mei 2026', 'May 2026'),
    photo: 'mainyuk',
    points: [
      l('Mengelola logistik, peserta, dan keamanan acara bersama tim 5 orang.', 'Managed logistics, participants, and security with a team of 5.'),
      l('Merancang konsep acara bertema permainan tradisional masa kecil agar peserta yang belum saling kenal berinteraksi.', 'Designed a childhood traditional games concept so participants who did not know each other would interact.'),
      l('Acara diikuti sekitar 15 peserta dengan tiket Rp65.000 hingga balik modal.', 'Around 15 participants at Rp65,000 per ticket; the event broke even.'),
    ],
  },
  {
    name: 'P2A International: AI in Health Industry',
    role: l('Delegasi BINUS University', 'BINUS University Delegate'),
    when: l('September – Oktober 2026', 'September – October 2026'),
    photo: '',
    points: [
      l('Mewakili BINUS dalam program kompetisi inovasi internasional bersama mahasiswa se-ASEAN.', 'Represented BINUS in an international innovation competition with students across ASEAN.'),
      l('Mengembangkan konsep penerapan AI di industri kesehatan bersama tim, termasuk infrastruktur sistemnya, hingga masuk 8 besar dari sekitar 20 peserta.', 'Developed an AI-in-health concept with the team, including its system infrastructure, reaching the Top 8 of about 20.'),
    ],
  },
  {
    name: 'International Communication Competition, BINUS University',
    role: sama('Liaison Officer'),
    when: l('November – Desember 2026', 'November – December 2026'),
    photo: '',
    points: [
      l('Mendampingi sekitar 10 peserta dan menjadi penghubung panitia dengan kelompok hingga kelompok tersebut meraih juara 2.', 'Accompanied about 10 participants as the committee liaison until the group won 2nd place.'),
      l('Membantu koordinasi kebutuhan, jadwal, dan informasi teknis, serta memastikan peserta mengikuti aturan lomba.', 'Coordinated needs, schedules, and technical information, and made sure participants followed the rules.'),
    ],
  },
  {
    name: 'HIMMCOMM, Jakarta',
    role: l('Aktivis, Koordinator Keamanan & Perlengkapan', 'Activist, Security & Equipment Coordinator'),
    when: l('Februari 2025 – Februari 2026', 'February 2025 – February 2026'),
    photo: '',
    points: [
      l('Merencanakan alur pengawasan, pos jaga, jadwal, rotasi, dan pembagian tugas untuk Welcoming Members dan HUT ke-17.', 'Planned supervision flow, guard posts, shifts, rotation, and job descriptions for Welcoming Members and the 17th Anniversary.'),
      l('Mengelola perlengkapan lintas divisi untuk empat program utama: inventaris, pengadaan, dan pengamanan aset.', 'Managed cross-division equipment for four main programs: inventory, procurement, and asset security.'),
      l('Ikut survei tempat, menyusun tata letak perlengkapan dan rundown, menjadi usher, serta membantu dekorasi booth.', 'Joined venue surveys, prepared equipment layout and rundown, served as usher, and helped decorate booths.'),
    ],
  },
]

export const achievements = [
  l('Best Group Presentation, SDGs Workshop, P2A Thailand, Rangsit University (2026)', 'Best Group Presentation, SDGs Workshop, P2A Thailand, Rangsit University (2026)'),
  l('8 besar dari sekitar 20 tim, P2A International: AI in Health Industry', 'Top 8 of about 20 teams, P2A International: AI in Health Industry'),
  l('Peringkat 2 nilai ujian terbaik kelas 12 IPS (2023/2024)', 'Ranked 2nd for best Grade 12 Social Sciences exam scores (2023/2024)'),
]
export const trainings = [sama('AI Elevate Training Program, Microsoft: Azure AI Basic Fundamental (2025)'), l('Webinar Youth Today x Join AIESEC, Delegate (2024)', 'Webinar Youth Today x Join AIESEC, Delegate (2024)')]
export const volunteers = [
  l('Penanaman pohon bersama relawan lain.', 'Tree planting with other volunteers.'),
  l('Kegiatan belajar seru bersama anak-anak di panti asuhan.', 'A fun learning activity with children at an orphanage.'),
]

export const technical = ['Public Relations', 'Marketing Communication', 'Instructional Communication', 'Public Speaking', 'Event Management', 'Logistics Management', 'Asset Inventory', 'Event Rundown Preparation', 'Cross-Division Coordination', 'Data Management', 'Marketing Content Production']
export const personal = ['Leadership', 'Teamwork', 'Time Management', 'Attention to Detail', 'Adaptability', 'Guidance & Mentoring', 'Interpersonal Communication']
export const software = [['Microsoft Word', ''], ['Microsoft PowerPoint', ''], ['Microsoft Excel', ''], ['Google Sheets', '/ikon/google-sheets.png']]
export const languages = [l('Indonesia, penutur asli', 'Indonesian, native'), l('Inggris, dasar', 'English, basic')]

export const gallery = [
  { img: 'himm-gathering', t: l('Gathering panitia HIMMCOMM', 'HIMMCOMM committee gathering') },
  { img: 'himm-welcoming', t: l('Welcoming Members HIMMCOMM 2025', 'HIMMCOMM Welcoming Members 2025') },
  { img: 'himm-overnight', t: l('HIMMCOMM Overnight', 'HIMMCOMM Overnight') },
  { img: 'himm-expo', t: l('Booth expo HIMMCOMM', 'HIMMCOMM expo booth') },
  { img: 'himm-hut', t: l('HUT ke-17 HIMMCOMM', 'HIMMCOMM 17th Anniversary') },
  { img: 'p2a-diskusi', t: l('Diskusi kelompok P2A', 'P2A group discussion') },
  { img: 'mainyuk-panitia', t: l('Panitia Main Yuk!', 'Main Yuk! committee') },
  { img: 'relawan-pohon', t: l('Penanaman pohon', 'Tree planting') },
  { img: 'relawan-panti', t: l('Belajar bersama di panti asuhan, Kampung Melayu', 'Fun learning at an orphanage, Kampung Melayu') },
]

export const certificates = [
  { img: 'sert-p2a', t: l('Passage to ASEAN Journey', 'Passage to ASEAN Journey'), by: l('Rangsit University · Juli 2026', 'Rangsit University · July 2026') },
  { img: 'sert-icc', t: l('Liaison Officer, ICC 2026', 'Liaison Officer, ICC 2026'), by: l('Communication Department, BINUS University', 'Communication Department, BINUS University') },
  { img: 'sert-microsoft', t: l('Azure AI Basic Fundamental', 'Azure AI Basic Fundamental'), by: l('elevAIte · Microsoft · April 2025', 'elevAIte · Microsoft · April 2025') },
  { img: 'sert-aiesec', t: l('Youth Today x Join AIESEC', 'Youth Today x Join AIESEC'), by: l('AIESEC in BINUS · September 2024', 'AIESEC in BINUS · September 2024') },
]
