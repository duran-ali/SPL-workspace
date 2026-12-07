# Tools (araclar)

Command-line helpers for checking content. They need Node.js (any recent version) and, for `metin.py`, Python 3. Run them from the repository root. `kontrol.js` and `benzer.js` only read files; they never change content.

| Tool | What it does |
|---|---|
| `node araclar/kontrol.js [codes] [--liste] [--sayfa]` | Checks that `program.js` and the content files match (every `hazir: true` day has a file and every file is loaded; `dersSonu`/`deneme` flags) and that the shuffle rule in `yukle.js` is the same as in `ortak/js/app.js`. Audits question format and counts: 8 per day, 25 end-of-course, 50 mock, five unique options, `d` in 0–4, `a` and `k` present. It also checks the correct-option length rate (limit 28%; chance is 20%, and when k options tie for longest the correct one counts 1/k), clearly longest correct options (1.3× the next longest) and answer spread. Length is checked for every question except those whose order is meaningful (roman-numeral statement lists, numeric options, `sabit: true`); questions that stay unshuffled only because of a "Hiçbiri" option are checked too. Exits with code 1 if anything fails. As notes (not errors) it reports an uneven answer spread in fixed-order questions and daily questions whose `k` page is outside the day's page range in `program.js`. `--liste` also lists questions whose correct option is the longest; `--sayfa` lists the out-of-range pages. |
| `node araclar/benzer.js <codes> [threshold] [--gun]` | Similarity screen: compares end-of-course and mock questions with the daily questions and with each other (word overlap, default threshold 0.40). With `--gun` it compares the daily questions of a course with each other instead. Every listed pair needs a human look. |
| `python araclar/metin.py cikar <pdf> <out.txt>` | Extracts a page-marked text from an official note PDF (needs `pdftotext`). Save the output in `duzey-N/kaynaklar/metin/`, which is gitignored because the text is copyrighted. |
| `python araclar/metin.py sayfa <txt> <offset> <from> <to>` | Prints the printed pages from–to. Offset is `pdfOfset` in `program.js`. |
| `python araclar/metin.py bul <txt> <offset> <pattern>...` | Finds the printed pages where a regex pattern occurs, which helps check a question's `k` page. |

`yukle.js` is the shared loader that the Node tools use. Its `SABIT_SIK` and `SAYISAL_SIK` patterns mirror the app's rule for options that are not shuffled (`ortak/js/app.js`); if one changes, change the other (`kontrol.js` checks this).

Examples:
```sh
node araclar/kontrol.js              # all courses
node araclar/kontrol.js 1016 --liste
node araclar/benzer.js 1016 0.35
node araclar/benzer.js 1016 --gun
python araclar/metin.py bul duzey-2/kaynaklar/metin/1016_Muhasebe_ve_Finansal_Raporlama.txt 7 "Luca Pacioli"
```
