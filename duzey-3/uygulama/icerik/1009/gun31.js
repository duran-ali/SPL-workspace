SPL.gun("1009", 31, {
  okuma: `
## Bugünün haritası
Süre, fiyat-faiz ilişkisini **düz bir çizgiyle** tahmin eder; gerçek ilişki ise **eğridir**. Bugün bu eğriliği ölçen **konveksiteyi**, sonra bir tahvilden elde edilen **getirinin kaynaklarını** (pozisyon taşıma, vade yapısı, kredi makası) işliyoruz.

1. Konveksite nedir?
2. Konveksite ile fiyat değişimi
3. Konveksitenin özellikleri
4. Düzeltilmiş ve efektif konveksite
5. Tahvilde dönem getirisi
6. Getirinin üç kaynağı

---

## 1. Konveksite nedir?
- Düzeltilmiş süreyle fiyat tahmini yalnızca **küçük** faiz değişimlerinde doğrudur; büyük değişimlerde yaklaşık kalır, çünkü fiyat ile faiz arasındaki ilişki **doğrusal değildir**. Bu doğrusal olmayan (dışbükey) ilişkiye **konveksite** denir.
- Şekil 8.2'de **süre**, fiyat-faiz eğrisine çizilen **teğet doğrusudur** (birinci türev). Faiz değiştikçe teğet ile gerçek fiyat arasında bir **sapma** açılır; bu sapma konveksitedir (**ikinci türev**).
- Konveksite **arzu edilen** bir özelliktir: konveksite arttıkça faiz düşerken fiyat **daha hızlı yükselir**, faiz artarken **daha yavaş düşer**.

## 2. Konveksite ile fiyat değişimi
> [!ezber] **Formüller**
> Konveksite = [1 / (1 + i)²] × Σ [Cₜ × (t² + t) / (1 + i)ᵗ] / P
> Konveksiteden gelen fiyat değişimi: **ΔP = ½ × P × Konveksite × (Δi)²**
> Toplam değişim ≈ süre etkisi (−D_mod × Δi × P) + konveksite etkisi.

- **Örnek 8.13 (s. 181-182):** Örnek 8.9'daki tahvil (fiyat 877,05, D_mod 6,40). Σ BD × t × (t + 1) ≈ 59.580,07 → konveksite = 59.580,07 / 1,21 / 877,05 ≈ **56,14**.
- Faiz %10'dan %9'a düşerse: süre etkisi **+56,13 TL**, konveksite etkisi ½ × 877,05 × 56,14 × 0,0001 ≈ **+2,46 TL** → yeni fiyat ≈ **935,65 TL** (yalnız süreyle 933,18 bulunmuştu).
- Konveksite etkisi (Δi)² ile çarpıldığı için faiz **düşse de artsa da** pozitiftir.

> [!dikkat] Örnek 8.13'teki karışıklık
> Notlar bir yerde "bu tahvilin **konveksitesini 2,46** olarak hesaplayabiliriz" diyor; oysa konveksite **56,14**, 2,46 ise konveksiteden gelen **fiyat değişimidir**. Son satırda da süre etkisi 56,13 yerine 56,14 yazılmış (877,05 + 56,14 + 2,46). Sonuç (≈ 935,65 TL) doğru; terimleri karıştırmayın.

## 3. Konveksitenin özellikleri
- **Pozitif konveksiteli** tahvil, faiz artsa da düşse de yatırımcıya avantaj sağlar: düşüşte fiyat doğrusal modelin öngördüğünden **fazla** yükselir, artışta **az** düşer. Bu yüzden pozitif konveksite tahvil değerine genel olarak **pozitif katkı** yapan bir risk ölçüsüdür.
- Faizler **geniş aralıkta** dalgalandığında koruyucu etki daha güçlü hissedilir; **volatilite arttığında** yüksek konveksiteli tahvillerin performansı göreli olarak iyileşir.

> [!ezber] **Kupon, vade ve konveksite**
> - **Kupon** yükseldikçe ortalama süre kısalır ve konveksite **düşer** (ters ilişki).
> - **Vade** uzadıkça konveksite **artar**.
> - Aynı vadede sıra: **kuponsuz > düşük kuponlu > yüksek kuponlu**.

- **Kuponsuz** tahvilin konveksitesi aynı vadeli kuponlu tahvilden **yüksektir**; fiyat-faiz ilişkisi daha **kavislidir**.

> [!dikkat] Kuponsuz tahvilde konveksite = vadenin karesi mi?
> s. 183'teki örnekte 3 yıllık kuponsuz tahvilin konveksitesi BD oranı × t² ile **9** bulunuyor ve "(Macaulay) konveksitesi vadenin karesine eşittir" deniyor. Oysa s. 181'deki formül (t² + t) / (1 + i)² kullanır; aynı tahvil için (%20 verimle) 12 / 1,44 ≈ **8,33** verir. İki farklı tanım karışmış görünüyor; bu sonuç sorulmadı.

## 4. Düzeltilmiş ve efektif konveksite
> [!ezber] **İki konveksite türü**
> - **Düzeltilmiş konveksite:** C_mod = C / (1 + r)². Örnek: C = 34, r = %10 → 34 / 1,21 ≈ **28,09**.
> - **Efektif konveksite:** EC = (P⁺ + P⁻ − 2 × P₀) / (ΔY² × P₀). Gelecekteki nakit akışları **belirsiz** olduğunda (efektif sürede olduğu gibi) daha uygundur.

- Örnek: P₀ = 98, faiz 100 baz puan artınca 95, düşünce 101,2 → EC = (101,2 + 95 − 196) / (0,01² × 98) ≈ **20,4**.
- **Örnek 8.14 (s. 183-184):** X (%10 kupon, 3 yıl), Y (%12 kupon, 3 yıl), Z (%12 kupon, 2 yıl), hepsi %15 verimle. Z en **kısa vadeli** olduğu için konveksitesi **en düşüktür**; aynı vadede **düşük kuponlu X**, Y'den daha konvekstir. Z için 10 baz puanla efektif konveksite: (95,28 + 94,97 − 2 × 95,12) / (0,001² × 95,12) ≈ **105**.

> [!dikkat] Örnek 8.14'ün ilk sorusu
> Soru "hangi tahvil faiz dalgalanmalarına **daha az duyarlıdır**" diye soruyor; çözüm ise konveksitesi en yüksek X'in dalgalanmalara "**en fazla direnç gösteren**" tahvil olduğunu söylüyor. Duyarlılık (süre) ile konveksite aynı şey değildir ve gerekçe karışıktır. Bu soru kullanılmadı; yukarıdaki genel kuralları (kupon ↑ → konveksite ↓, vade ↑ → konveksite ↑) bilin.

## 5. Tahvilde dönem getirisi
> [!ezber] **Dönem getirisi**
> r = [(Pₜ − P₀) + C] / P₀; kupon yoksa yalnızca fiyat değişimi.
> Finansman maliyeti varsa payda düşülür: r = [(Pₜ − P₀) + C − P₀ × finansman oranı] / P₀.

- Örnek: 2 yıllık, %5 kuponlu tahvil 95,5'ten alınıyor, 6 ay sonra 97 → kazanç (97 − 95,5) + 5/2 = **4 TL**, r = 4 / 95,5 ≈ **%4,2**. Yıllık %1 (6 aylık %0,5) finansman maliyetiyle: 4 − 95,5 × 0,005 ≈ 3,52 → r ≈ **%3,7**.

## 6. Getirinin üç kaynağı
> [!ezber] **Kâr/Zarar = Pozisyon taşıma getirisi + Vade yapısı değişim etkisi + Kredi makası değişim etkisi**

**Pozisyon taşıma getirisi (roll + carry)**
- Faizler **değişmeden** yalnızca **vadeye kalan sürenin kısalmasından** gelen getiri; hem **kupon** hem **fiyat** etkisi içerir.
- Örnek: 2 yıllık, %7 kuponlu (6 ayda 3,5), %10 iskonto: P₀ = 94,68, 6 ay sonra P₁ = 95,91 → (95,91 − 94,68) + 3,5 = **4,74 TL**. Kısa yol: **P₀ × dönem verimi** = 94,68 × 0,05 = 4,74.
- Tahvil **iskontolu** olduğu için fiyat etkisi pozitif; **primli** olsaydı fiyat etkisi **negatif** olurdu.
- **Riding the yield curve:** spot eğrisi **pozitif eğimli** ve **değişmesi beklenmiyorsa** uygulanır; vade yaklaştıkça verim düşer, fiyat yükselir.

**Vade yapısındaki değişim ve kredi makası**
- **Vade yapısı etkisi:** piyasada faizlerin (iskonto oranlarının) değişmesinin fiyata etkisi.
- **Kredi makası etkisi:** ihraççının kredi durumu **iyileşirse makas daralır**, kötüleşirse genişler. Makas risk primi olarak verimin içindedir; **makas daralırsa verim düşer** (fiyat artar), genişlerse verim artar.

> [!bilgi] Notlardaki 4 yıllık örnek (s. 185-186)
> Spot faizler %10 / %12 / %15 / %19, kredi makası 30 baz puan, %10 kuponlu tahvil 1 yıl taşınıyor:
> - P₀ ≈ 77,82 → 1 yıl sonra P₁ ≈ 88,76 → pozisyon taşıma = 88,76 − 77,82 + 10 = **20,94 TL** (≈ %27; 10 TL kupon + 10,94 TL fiyat)
> - Spot faizler 50 baz puan artarsa P₂ ≈ 87,72 → vade yapısı etkisi **−1,04 TL**
> - Kredi makası 10 baz puan genişlerse P₃ ≈ 87,52 → kredi makası etkisi **−0,20 TL**
> - Toplam ≈ **19,7 TL**

- **Örnek 8.15 (s. 186-187):** yatay %20 eğri, %15 kuponlu (6 ayda 7,5) 2 yıllık tahvil: P₀ = 92,07 → pozisyon taşıma **9,21** (= 92,07 × 0,10); faiz 200 bp düşerse **+2,42**; makas 20 bp daralırsa **+0,25**; %5 yıllık finansman 92,07 × 0,05/2 = **2,30** → toplam getiri (9,21 + 2,42 + 0,25 − 2,30) / 92,07 ≈ **%10,4**.
`,
  sorular: [
    {
      s: "Tahvil fiyatı-faiz grafiğinde **süre** ve **konveksite** neyi temsil eder?",
      c: ["Süre eğrinin ikinci türevini, konveksite birinci türevini gösterir", "İkisi de aynı teğet doğrusunun eğimini gösterir", "Süre teğeti (1. türev), konveksite teğetten sapmayı (2. türev)", "Süre vadeye kadar verimi, konveksite kupon oranını gösterir", "Konveksite teğet doğrusunu, süre ise eğrinin kavisini gösterir"],
      d: 2,
      a: "Süre, fiyat-verim eğrisine çizilen **teğet doğrusudur** (verime göre **birinci türev**). Faiz değiştikçe teğet ile gerçek fiyat arasında açılan fark **konveksitedir** (**ikinci türev**). Konveksite arttıkça bu fark büyür; yani yalnız süreyle yapılan tahmin daha çok sapar.",
      k: "1009 resmi not s. 181"
    },
    {
      s: "Vadeleri **aynı** olan üç tahvilin **konveksite** sıralaması notlara göre genellikle nasıldır?",
      c: ["Yüksek kuponlu > düşük kuponlu > kuponsuz", "Düşük kuponlu > kuponsuz > yüksek kuponlu", "Kuponsuz > yüksek kuponlu > düşük kuponlu", "Kuponsuz > düşük kuponlu > yüksek kuponlu", "Üçünün konveksitesi de vadeye eşit olduğu için aynıdır"],
      d: 3,
      a: "Kupon yükseldikçe nakit akışları vadeye daha az yığılır, ortalama süre kısalır ve **konveksite düşer**. Bu yüzden aynı vadede sıra **kuponsuz > düşük kuponlu > yüksek kuponlu** olur. Vade uzadıkça ise konveksite artar.",
      k: "1009 resmi not s. 182-183"
    },
    {
      s: "Fiyatı **1.000 TL**, düzeltilmiş süresi **5**, konveksitesi **40** olan bir tahvilde faiz **2 puan düşerse** (Δi = −0,02), süre ve konveksite birlikte kullanıldığında yeni fiyat yaklaşık kaç TL olur?",
      c: ["892,00", "908,00", "1.092,00", "1.100,00", "1.108,00"],
      d: 4,
      a: "Süre etkisi: −5 × (−0,02) × 1.000 = **+100 TL**. Konveksite etkisi: ½ × 1.000 × 40 × 0,02² = **+8 TL**. Yeni fiyat ≈ **1.108 TL**. 1.100 yalnız süre etkisidir; 1.092 konveksiteyi çıkarmaktan gelir. Konveksite etkisi faiz düşse de artsa da **pozitiftir**.",
      k: "1009 resmi not s. 181-182"
    },
    {
      s: "Konveksitesi **50**, vadeye kadar verimi **%8** olan bir tahvilin **düzeltilmiş konveksitesi** yaklaşık kaçtır?",
      c: ["21,43", "42,87", "46,30", "50,00", "58,32"],
      d: 1,
      a: "C_mod = C / (1 + r)² = 50 / 1,08² = 50 / 1,1664 ≈ **42,87**. 46,30 yalnız bir kez (1,08'e) bölmekten, 58,32 bölmek yerine çarpmaktan gelir. Düzeltilmiş süre MD / (1 + r) iken, düzeltilmiş konveksitede payda (1 + r)²'dir.",
      k: "1009 resmi not s. 183"
    },
    {
      s: "Fiyatı **100 TL** olan bir tahvil, faizler 50 baz puan artınca **97,60**, 50 baz puan düşünce **102,50** TL oluyor. Bu tahvilin **efektif konveksitesi** kaçtır?",
      c: ["0,20", "0,40", "20", "40", "4.000"],
      d: 3,
      a: "EC = (P⁺ + P⁻ − 2P₀) / (ΔY² × P₀) = (97,60 + 102,50 − 200) / (0,005² × 100) = 0,10 / 0,0025 = **40**. ΔY'nin karesini almamak 0,20'yi, 50 baz puanı 0,05 almak 0,40'ı, paydayı ayrıca 2 ile çarpmak 20'yi, P₀'ı unutmak 4.000'i verir.",
      k: "1009 resmi not s. 183"
    },
    {
      s: "Yıllık %6 kuponlu (6 ayda bir ödemeli) bir tahvil **96 TL**'den alınıyor ve 6 ay sonra fiyatı **98 TL** oluyor. Yıllık finansman maliyeti **%2** ise 6 aylık dönem getirisi yaklaşık kaçtır?",
      c: ["%3,21", "%4,21", "%5,21", "%7,33", "%8,33"],
      d: 1,
      a: "Kazanç = (98 − 96) + 6/2 − 96 × 0,01 = 2 + 3 − 0,96 = 4,04 TL → r = 4,04 / 96 ≈ **%4,21**. Finansmanı düşmemek %5,21'i, yıllık %2 maliyetin tamamını düşmek %3,21'i, kuponun tamamını (6 TL) almak %7,33 ya da %8,33'ü verir.",
      k: "1009 resmi not s. 184"
    },
    {
      s: "Yıllık %10 kuponlu (6 ayda bir 5 TL), 2 yıl vadeli tahvilin fiyatı yıllık %12 iskonto oranıyla (6 aylık %6) **96,53 TL**'dir. Faizler değişmezse 6 aylık **pozisyon taşıma getirisi** yaklaşık kaç TL olur?",
      c: ["0,79", "4,83", "5,00", "5,79", "11,58"],
      d: 3,
      a: "Kısa yol: P₀ × dönem verimi = 96,53 × 0,06 ≈ **5,79 TL**. Uzun yol: 6 ay sonra fiyat ≈ 97,33 → (97,33 − 96,53) + 5 ≈ 5,79. 0,79 yalnız fiyat etkisi, 5,00 yalnız kupon, 4,83 kupon oranıyla (0,05), 11,58 yıllık verimle çarpmaktan gelir. Tahvil iskontolu olduğu için fiyat etkisi pozitiftir.",
      k: "1009 resmi not s. 185"
    },
    {
      s: "Tahvil ihraççısının **kredi durumu iyileşirse** kredi makası, vadeye kadar verim ve tahvil fiyatı nasıl etkilenir?",
      c: ["Makas daralır, verim düşer, fiyat artar", "Makas genişler, verim artar, fiyat düşer", "Makas daralır, verim artar, fiyat düşer", "Makas genişler, verim düşer, fiyat artar", "Makas değişmez; yalnızca kupon oranı düşer"],
      d: 0,
      a: "Kredi koşulları **iyileşince makas daralır**. Makas risk primi olarak vadeye kadar verimin içinde fiyatlandığı için **verim düşer** ve tahvil **fiyatı artar**; kredi makası etkisi pozitif olur (Örnek 8.15'te 20 bp daralma +0,25 TL). Kötüleşmede tersi olur.",
      k: "1009 resmi not s. 186"
    }
  ]
});
