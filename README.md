<!-- SPDX-License-Identifier: MIT -->
# Nusantara Angka — Statistik Nasional Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/salikamarlisa3-cell/best-national-statistics-site-20261126-0539-v1/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/salikamarlisa3-cell/best-national-statistics-site-20261126-0539-v1/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Entry for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

An original, fully offline national statistics site for Indonesia, built from official BPS (Badan Pusat Statistik) releases:

- **Ringkasan** — headline indicators: population 281,603,800 (mid-2024 projection), GDP growth 5.03% (2024), poverty 8.57% (Sep 2024), open unemployment 4.91% (Aug 2024), HDI 75.02 (2024), plus a six-year trend chart drawn in code.
- **Provinsi** — searchable, sortable table of all 38 provinces (population, HDI, poverty, unemployment) with region filters.
- **Bandingkan** — side-by-side province comparison with winner highlighting and a population chart.
- **Ekonomi & Tren** — GDP, Gini, life expectancy and schooling KPIs with HDI and poverty charts.
- **Sumber Data** — every figure traced to its BPS release.

The site is static files under `app/` with no build step and no network requests; charts are drawn with the Canvas API in `app/main.js`. Run it with `node serve.ts`, hand it in with `node main.ts`.

Data sources: BPS Berita Resmi Statistik (economic growth 2024; poverty profile September 2024; employment August 2024; HDI 2024; population projection 2020–2050 / Statistical Yearbook 2025).
