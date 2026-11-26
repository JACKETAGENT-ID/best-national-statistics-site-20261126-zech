# Nippon Numbers — Japan's National Statistics

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-zech/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/best-national-statistics-site-20261126-zech/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An original national statistics portal for Japan — dashboard-first, fully static, zero network requests.

## What it is

- **Dashboard** (`#/`) — eight headline indicators (population, GDP per capita, exports, fertility rate, life expectancy, unemployment, government debt, median age), a 1950–2024 population chart, the five largest prefectures and a Japan-vs-world teaser.
- **Historical trends** (`#/trends`) — multi-decade SVG line charts for population, GDP per capita, fertility and life expectancy, with an indicator switcher, a year-range selector and a full data table.
- **Prefectures ranked** (`#/prefectures`) — all 47 prefectures in a sortable table (population, area, density) with a live filter and a top-10 bar chart by population or density.
- **Japan vs the world** (`#/compare`) — side-by-side bar charts against the US, China, Germany, the UK and South Korea on life expectancy, GDP per capita, fertility and median age.
- **Sources & method** (`#/sources`) — every source, and how each figure was computed.

Every figure is real and carries its source and year next to the number. Sources: Statistics Bureau of Japan, MHLW, Ministry of Finance, IMF World Economic Outlook, UN World Population Prospects 2024, World Bank.

## Run it

```sh
node serve.ts   # http://localhost:8080
```

Static files under `app/`, no build step, no framework, no network requests. `main.ts` hands the site in per the make.fun kit.
