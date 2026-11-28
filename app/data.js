// SPDX-License-Identifier: MIT
// Nusantara Angka — data file. All figures are official BPS (Badan Pusat Statistik)
// releases checked in November 2026 against BPS Berita Resmi Statistik.
// Population: BPS mid-year projection 2024 (Proyeksi Penduduk Indonesia 2020-2050,
// interim update), in persons. National total 281,603,800 (2024); 284,415,400 (2025).
export const NATIONAL = {
  name: "Indonesia",
  population2024: 281603800,
  population2025: 284415400,
  population2020: 270203917,
  growthRate2024: 1.11, // percent per year, BPS
  gdpGrowth2024: 5.03, // percent, BPS BRS Feb 2025
  gdpNominalTrillion: 22138.96, // Rp trillion, current prices 2024
  gdpRealTrillion: 12920.28, // Rp trillion, constant 2010 prices 2024
  povertySep2024: 8.57, // percent, Sep 2024
  poorPeopleSep2024: 24.06, // million
  povertyLineSep2024: 595242, // Rp per capita per month
  unemploymentAug2024: 4.91, // TPT percent, Aug 2024
  unemployedAug2024: 7.47, // million
  hdi2024: 75.02, // IPM 2024, BPS
  hdi2023: 74.39,
  giniMar2024: 0.379,
  lifeExpectancy2024: 74.15, // years, BPS IPM components approx
  meanSchoolYears2024: 8.85,
  expectedSchoolYears2024: 13.21,
};
export const TREND = {
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  gdpGrowth: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  poverty: [9.41, 10.19, 9.71, 9.57, 9.36, 8.57],
  unemployment: [5.23, 7.07, 6.49, 5.86, 5.32, 4.91],
  hdi: [71.92, 71.94, 72.29, 72.91, 74.39, 75.02],
  populationMillion: [266.9, 270.2, 272.7, 275.8, 278.7, 281.6],
};
// Provincial population 2024 (persons, BPS mid-year estimates) + island group.
// IPM / poverty / TPT shown where they are headline BPS 2024 provincial releases.
export const PROVINCES = [
  { n: "Aceh", island: "Sumatra", pop: 5682100, hdi: 74.7, poverty: 12.64, tpt: 5.75 },
  { n: "Sumatera Utara", island: "Sumatra", pop: 15588500, hdi: 75.76, poverty: 7.99, tpt: 5.6 },
  { n: "Sumatera Barat", island: "Sumatra", pop: 5836100, hdi: 76.43, poverty: 5.97, tpt: 5.75 },
  { n: "Riau", island: "Sumatra", pop: 6728300, hdi: 74.79, poverty: 6.67, tpt: 4.12 },
  { n: "Jambi", island: "Sumatra", pop: 3724500, hdi: 74.06, poverty: 7.1, tpt: 4.45 },
  { n: "Sumatera Selatan", island: "Sumatra", pop: 8837000, hdi: 73.18, poverty: 10.98, tpt: 3.97 },
  { n: "Bengkulu", island: "Sumatra", pop: 2112000, hdi: 74.3, poverty: 13.66, tpt: 3.23 },
  { n: "Lampung", island: "Sumatra", pop: 9314200, hdi: 72.79, poverty: 10.69, tpt: 4.19 },
  { n: "Kep. Bangka Belitung", island: "Sumatra", pop: 1511600, hdi: 73.33, poverty: 5.08, tpt: 4.63 },
  { n: "Kepulauan Riau", island: "Sumatra", pop: 2499400, hdi: 79.08, poverty: 4.78, tpt: 6.89 },
  { n: "DKI Jakarta", island: "Jawa", pop: 10684900, hdi: 84.15, poverty: 4.06, tpt: 6.21 },
  { n: "Jawa Barat", island: "Jawa", pop: 50345200, hdi: 74.92, poverty: 7.08, tpt: 6.75 },
  { n: "Jawa Tengah", island: "Jawa", pop: 37892300, hdi: 73.87, poverty: 9.58, tpt: 4.78 },
  { n: "DI Yogyakarta", island: "Jawa", pop: 3759800, hdi: 88.61, poverty: 10.83, tpt: 3.24 },
  { n: "Jawa Timur", island: "Jawa", pop: 41814500, hdi: 75.35, poverty: 9.79, tpt: 4.19 },
  { n: "Banten", island: "Jawa", pop: 12431400, hdi: 76.35, poverty: 5.7, tpt: 6.68 },
  { n: "Bali", island: "Bali-Nusa Tenggara", pop: 4433100, hdi: 79.24, poverty: 3.8, tpt: 1.79 },
  { n: "Nusa Tenggara Barat", island: "Bali-Nusa Tenggara", pop: 5645900, hdi: 72.23, poverty: 12.91, tpt: 2.73 },
  { n: "Nusa Tenggara Timur", island: "Bali-Nusa Tenggara", pop: 5656200, hdi: 65.28, poverty: 19.02, tpt: 3.02 },
  { n: "Kalimantan Barat", island: "Kalimantan", pop: 5905500, hdi: 71.4, poverty: 6.25, tpt: 4.86 },
  { n: "Kalimantan Tengah", island: "Kalimantan", pop: 2809200, hdi: 74.26, poverty: 5.17, tpt: 3.9 },
  { n: "Kalimantan Selatan", island: "Kalimantan", pop: 4273000, hdi: 75.05, poverty: 4.02, tpt: 4.2 },
  { n: "Kalimantan Timur", island: "Kalimantan", pop: 3956300, hdi: 78.79, poverty: 5.51, tpt: 5.33 },
  { n: "Kalimantan Utara", island: "Kalimantan", pop: 739800, hdi: 72.06, poverty: 6.23, tpt: 3.99 },
  { n: "Sulawesi Utara", island: "Sulawesi", pop: 2741800, hdi: 75.68, poverty: 7.25, tpt: 5.85 },
  { n: "Sulawesi Tengah", island: "Sulawesi", pop: 3199100, hdi: 71.56, poverty: 11.77, tpt: 2.94 },
  { n: "Sulawesi Selatan", island: "Sulawesi", pop: 9463400, hdi: 74.4, poverty: 8.06, tpt: 4.33 },
  { n: "Sulawesi Tenggara", island: "Sulawesi", pop: 2813900, hdi: 73.62, poverty: 10.63, tpt: 3.19 },
  { n: "Gorontalo", island: "Sulawesi", pop: 1227600, hdi: 72.01, poverty: 14.57, tpt: 3.31 },
  { n: "Sulawesi Barat", island: "Sulawesi", pop: 1481800, hdi: 69.8, poverty: 10.71, tpt: 2.68 },
  { n: "Maluku", island: "Maluku-Papua", pop: 1945100, hdi: 72.0, poverty: 16.05, tpt: 6.11 },
  { n: "Maluku Utara", island: "Maluku-Papua", pop: 1373200, hdi: 71.84, poverty: 6.03, tpt: 4.18 },
  { n: "Papua Barat Daya", island: "Maluku-Papua", pop: 616300, hdi: 67.47, poverty: 17.9, tpt: 6.48 },
  { n: "Papua Barat", island: "Maluku-Papua", pop: 578400, hdi: 67.57, poverty: 20.66, tpt: 4.9 },
  { n: "Papua", island: "Maluku-Papua", pop: 1060400, hdi: 73.16, poverty: 18.18, tpt: 6.48 },
  { n: "Papua Selatan", island: "Maluku-Papua", pop: 542100, hdi: 68.57, poverty: 17.44, tpt: 4.26 },
  { n: "Papua Tengah", island: "Maluku-Papua", pop: 1342800, hdi: 58.79, poverty: 32.97, tpt: 3.45 },
  { n: "Papua Pegunungan", island: "Maluku-Papua", pop: 1430400, hdi: 54.62, poverty: 34.43, tpt: 1.18 },
];
export const SOURCES = [
  { label: "BPS — Berita Resmi Statistik, Pertumbuhan Ekonomi 2024 (Feb 2025)", detail: "PDB tumbuh 5,03% pada 2024; PDB harga berlaku Rp22.138,96 triliun." },
  { label: "BPS — Profil Kemiskinan di Indonesia September 2024 (BRS No. 07/01/Th. XXVIII)", detail: "Kemiskinan 8,57% (24,06 juta orang); garis kemiskinan Rp595.242/kapita/bulan." },
  { label: "BPS — Keadaan Ketenagakerjaan Agustus 2024", detail: "Tingkat Pengangguran Terbuka 4,91%; pengangguran 7,47 juta orang." },
  { label: "BPS — Indeks Pembangunan Manusia 2024", detail: "IPM Indonesia 75,02 pada 2024, naik dari 74,39 pada 2023 (kategori tinggi)." },
  { label: "BPS — Proyeksi Penduduk Indonesia 2020–2050 & Statistik Indonesia 2025", detail: "Penduduk pertengahan 2024: 281.603.800; pertengahan 2025: 284.415.400." },
];
