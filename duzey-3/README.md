# SPL Level 3 study module (Düzey 3)

Study app for the Capital Market Activities **Level 3** licensing exam (Sermaye Piyasası Faaliyetleri Düzey 3) run by SPL in Turkey. The study content and the app interface are in Turkish, like the exam. All 12 courses are ready.

## Study app
**Open `uygulama/index.html` in a browser** (double-click works). No internet connection or installation is needed. It also runs online: https://duran-ali.github.io/SPL-workspace/

The app works the same way as Levels 1 and 2 (daily reading, mini tests, end-of-course test, mock exam, mistake notebook, preview mode, backup and restore); see [`../duzey-1/README.md`](../duzey-1/README.md) for the details. Level 3 keeps its progress in a **separate record**, so your Level 1 and Level 2 progress is not affected.

> SPL's official study-note PDFs are not in this repository because of copyright. For the "resmi not" (official note) links to work offline, download the PDFs under the file names listed in [`kaynaklar/README.md`](kaynaklar/README.md). The online version links to the PDFs on SPL's website instead.

## Courses
Level 3 has 12 courses (e-LS exam guide, section 3). Nine of them are the Level 2 courses.

| Code | Course | Status |
|---|---|---|
| 1008 | Genel Ekonomi (General Economics) | **Ready:** 26 days, 208 mini-test questions, 25-question end-of-course test, 50 mock exam questions |
| 1009 | Temel Finans Matematiği ve Değerleme Yöntemleri (Basic Financial Mathematics and Valuation Methods) | **Ready:** 38 days, 304 mini-test questions, 25-question end-of-course test, 50 mock exam questions |
| 1013 | Kurumlarda ve Sermaye Piyasasında Vergilendirme (Taxation of Companies and Capital Markets) | **Ready:** 30 days, 240 mini-test questions, 25-question end-of-course test, 50 mock exam questions |
| 1002, 1004, 1006, 1007, 1010, 1016 | Level 2 courses | Shared with Level 2 |
| 1003, 1005, 1012 | Level 1 courses | Shared with Levels 1 and 2 |

Shared courses are not copied: the Level 3 app loads their plan and content from the `duzey-2/` and `duzey-1/` folders, so any fix made there appears in every level. The full mock exam opens once the end-of-course tests of all courses are done.

**1008 at a glance:** basic concepts: economic systems, utility, goods, factors of production, the production possibilities curve, supply, demand and market equilibrium, elasticity, production and costs, market structures and oligopoly models (days 1–5), monetary policy: money and money supply, money demand theories, the central bank and the CBRT, policy instruments and goals, the LM curve (6–10), fiscal policy: public spending and revenue, taxes, the budget, multipliers, the IS curve, IS-LM, crowding out and schools of thought (11–14), macroeconomic indicators: national income, unemployment, inflation, Turkish data, business cycles, economic growth, Cobb-Douglas, the Solow model and the middle-income trap (15–21), international economics: trade theories, the balance of payments, trade policy, the foreign exchange market, forward rates, parity conditions, exchange rate regimes, carry trade and the Mundell-Fleming model (22–26).

**1009 at a glance:** time value of money: simple, compound, effective and continuous interest, future and present value, annuities, loan instalments and perpetuities (days 1–3), return and risk: holding-period, arithmetic/geometric, money- and time-weighted and annualised returns, taxes, inflation, costs and leverage, variance, semivariance, covariance, correlation, risk premiums and the normal distribution (4–9), portfolio theory: utility and indifference curves, the Markowitz mean-variance model and Tobin's separation theorem (10–12), CAPM: the capital market line, the market portfolio, beta, the SML, alpha, beta estimation and the index model (13–15), arbitrage pricing theory: factor models, arbitrage, Chen-Roll-Ross, Fama-French and Carhart (16–18), fundamental analysis: economic and industry analysis, Porter's five forces, financial modelling, dividend discount models, free cash flows, WACC, terminal value and market multiples (19–25), technical analysis: Elliott waves, trends, indicators, support-resistance, formations and gaps (26–27), bond valuation: risks and yields, spot, par and forward rates, duration, convexity, holding-period return, clean/dirty prices, spreads, swaps, inflation-linked and floating-rate bonds and bills (28–33), portfolio performance measurement: Sharpe, Treynor, M², Sortino, Jensen, appraisal, information and capture ratios, BHB attribution, factor-based analysis, active share and benchmarks (34–38).

**1013 at a glance:** basic concepts: the Turkish tax system, current income and corporate tax rates, provisional tax, taxing procedures, tax liability, tax ID numbers and residence certificates, return types, penalties, late-payment interest and statutes of limitation (days 1–2), corporate tax: taxpayers, the participation, fund, real estate and share sale, sale-leaseback, İstanbul Finance Centre and foreign branch exemptions, foreign funds and industrial property, dividend withholding and reduced rates, deductions and non-deductible expenses, derivatives and loss carry-forward, mergers and splits, thin capitalisation, transfer pricing, capital reduction, filing, the domestic and global minimum taxes, the 5% compliance discount and the asset amnesty (varlık barışı) (3–13), taxation of capital market instruments: the ordinary regime versus provisional article 67, shares, bonds, Eurobonds, lease certificates, reverse repo, deposits, funds, investment trusts, warrants, non-resident individuals and tax treaties, withholding agents and custodians, the withholding base (FIFO, accrued interest, FX, futures and options, swaps), offsetting losses, the voluntary return, transfers and physical delivery, investment funds, Eurobonds and Mint certificates, and a summary of provisional article 67 (14–28), the annexes: tables for corporate and individual investors and the tax calendar (29–30).

## Conflicts in the official sources
Points where an official note contradicts itself, or where a worked example does not add up, are not tested. The day shown has a "dikkat" (caution) box.

**1008:**
- **Repo and reverse repo direction:** p. 54 says the CBRT injects liquidity with a reverse repo; p. 69 names the same operation a repo (day 7).
- **CBRT goal independence:** p. 62 says the CBRT has no goal independence; p. 70 says it "in a sense" gained it in 2001 (day 8).
- **Central bank money:** p. 64 and the table on p. 128 define it as the monetary base plus public deposits; the text on p. 129 says reserve money plus public deposits (day 18).

**1009** (mostly calculation slips in worked examples; the method is taught, the wrong figure is not tested):
- **Valuation:** Ex. 6.13 base value 54.45 vs 50.75 TL (p. 133, day 24).
- **Bond yields and prices:** Ex. 8.1 "10th year" and "4.8881%" (pp. 163–164, day 28); 3-year par rate 15.69 vs 15.90, Ex. 8.6 part 2 and Ex. 8.8 rounding (pp. 166–172, day 29); matrix pricing yields and the first Z-spread term (pp. 190, 192, day 32); swap coupon 5% vs 2.5% and Ex. 8.20 dividing by 8 with quarterly payments (pp. 193, 197, day 33).
- **Duration and convexity:** a self-contradicting "inverse relation" sentence, a 1 bp vs 10 bp example and duration-gap amounts off by ×100 (pp. 175–180, day 30); Ex. 8.13 and 8.14 mixing up convexity and sensitivity, and the zero-coupon convexity figure (pp. 181–184, day 31).
- **Performance measures:** advice on Sharpe/Treynor vs Jensen (pp. 203, 207, day 34); Ex. 9.4 Sharpe values (p. 220, day 36); Ex. 9.9 active risk and the active share figure (pp. 227–228, day 37).
- Smaller typos (pp. 24, 27, 34, 40, 62, 84, 132, 140, 147, 150, 151, 160, 224) are left out of the questions. Two points are not taught: p. 41 calls a risk-averse investor's indifference curves "içbükey" (concave), and p. 69 lists defence companies among sectors with beta above 1.

**1013** (many rates and dates changed recently; check current law before the exam):
- **Rates:** share sale exemption 75% in the law (p. 19) vs 50% by Presidential Decree 9160 (day 4); old rates on p. 25 (days 1, 6); provisional tax rates given only up to 2025 (p. 3, day 1); capital reduction tables assume 20%/10% (pp. 50–56, day 11); the voluntary return rate (p. 123, day 24); 15% vs 0% on fund portfolio income (pp. 161/163 vs 129/133, day 28).
- **End dates of provisional article 67 and the 0% rates:** pp. 68–70 (day 14); government bonds (pp. 76–77, "31 Haziran", day 16); futures (pp. 90–91, day 19); annex dates 31.12.2025 vs 31.12.2026 and 31.12.2023 vs 31.12.2026 (pp. 175–181, day 29).
- **Scope:** bonds issued abroad (p. 104 vs pp. 76–80, day 21); Decree 2009/14580 (p. 96 vs p. 113, day 23); the number of security classes (pp. 120, 128, 154, day 24); OTC transfers with no customer price (pp. 101–102 vs p. 142, day 28); real estate and venture capital trust rate for non-residents (p. 95, day 19; 10% in annex 2 vs 0% in annex 4, day 29).
- **Procedure:** residence certificate renewal every 3 years (pp. 9–10) vs every year (p. 167) (day 2); withholding return deadline the 20th, 26th or 28th (pp. 143, 160, annex 5, day 30); the Constitutional Court footnote on p. 129 (day 26).
- **Examples:** old years and limits (pp. 71–72, day 15), impossible dates (pp. 110–111, day 23), an inconsistent result (pp. 24–25, day 5), typos on pp. 112, 184 and 185.

## Question review (December 2026)
The 977 questions of Level 3's own courses were checked the same way as Levels 1 and 2 (`node ../araclar/kontrol.js 1008 1009 1013`, `node ../araclar/benzer.js <code>`, also with `--gun`):

| Course | Questions | Correct option is the longest | A–E spread |
|---|---|---|---|
| 1008 | 283 | 22% | 57/57/57/55/57 |
| 1009 | 379 | 11% | 79/75/74/74/77 |
| 1013 | 315 | 12% | 62/63/66/62/62 |

- Ties for longest count as shared, so a set with no length cue scores the 20% chance rate. In no question is the correct option clearly longer than the others (1.3× or more).
- End-of-course and mock exam questions were screened for similarity against the daily questions, and daily questions against each other; near-duplicates were rewritten, and the remaining listed pairs test different facts.
- Every numerical answer in 1009 was recalculated, with the working shown in the explanation.

## Folder structure
```
duzey-3/
├── README.md                 ← this file
├── uygulama/                 ← the study app
│   ├── index.html
│   ├── veri/program.js       ← daily plan; shared courses come from duzey-2 and duzey-1
│   └── icerik/1008, 1009, 1013/  ← gunXX.js, ders-sonu.js, deneme.js
└── kaynaklar/                ← download list (README.md); PDFs are not in the repository
```

The app code and styles are shared by all levels and live in [`../ortak/`](../ortak/).

## Keeping up to date
- The study notes were last updated on 2026-06-30. Before each exam period, check the "Güncelleme Tablosu" (update table) at https://spl.com.tr/sinav-calisma-notlari/
- Legislation cut-off date: https://spl.com.tr/mevzuat-kesim-tarihi/
