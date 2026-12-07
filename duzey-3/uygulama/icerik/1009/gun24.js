SPL.gun("1009", 24, {
  okuma: `
## Bugünün haritası
İNA modelinin son adımları: **iskonto oranının** seçimi (AOSM ve özsermaye maliyeti), **uç (terminal) değer** ve dikkat edilecek noktalar, **firma değerinden özsermaye değerine ve pay başına değere** geçiş ve **hassasiyet analizi**. ABC A.Ş. örneği tamamlanır.

1. İskonto oranı: nakit akımıyla tutarlılık
2. Özsermaye maliyeti ve AOSM
3. Uç değer yaklaşımları
4. Uç değerde hata riskleri
5. Firma değerinden pay başına değere
6. Hassasiyet analizi

---

## 1. İskonto oranı
İskonto oranı, değerleme sonucunu en çok etkileyen adımlardandır ve **nakit akımının doğasıyla tutarlı** olmalıdır.

> [!ezber] **FSNA** (tüm sermayedarlara ait) → **AOSM (WACC)** ile iskonto edilir.
> **ÖSNA** (finansman giderleri düşülmüş) → **özsermaye maliyeti (kÖS)** ile iskonto edilir.

## 2. Özsermaye maliyeti ve AOSM
> [!ezber] **kÖS = r_f + β × [E(r_m) − r_f]** (FVFM)
> r_f: temerrüt riski taşımayan varlığın (ör. uzun vadeli devlet tahvili) getirisi; β: hisse getirilerinin piyasa hareketlerine duyarlılığı; [E(r_m) − r_f]: piyasa risk primi.
> **AOSM = ÖS/(ÖS + B) × kÖS + B/(ÖS + B) × kB × (1 − VO)**
> Ağırlıklar borç ve özsermayenin **piyasa değerleridir**; borç maliyeti **vergi sonrası** alınır.

> [!bilgi] **Örnek 6.10 (ABC A.Ş.):** r_f %10, piyasa risk primi %6, β 1,20, kB %14, vergi %20, hedef yapı %30 borç / %70 özsermaye.
> kÖS = 10 + 1,2 × 6 = **%17,2** (ÖSNA için); vergi sonrası kB = 14 × 0,8 = %11,2.
> AOSM = 0,70 × 17,2 + 0,30 × 11,2 = 12,04 + 3,36 = **%15,4** (FSNA için).

## 3. Uç (terminal) değer
İNA'da **işletmenin sürekliliği (going concern)** esastır; açık tahmin ufkundan sonraki sonsuz akımlar, ufkun **son yılına** indirgenmiş tek bir **uç değer** olarak ifade edilir.

| Yaklaşım | Özü | Eleştiri / not |
|---|---|---|
| **Çarpan (exit multiple)** | Son yıl göstergesine (FAVÖK, net kâr, defter değeri) emsal çarpanı (FD/FAVÖK, F/K) uygulanır | İçsel değerleme modeline piyasa çarpanı katmak, **piyasadaki yanlış fiyatlamaları modele taşıma** riski nedeniyle teorik olarak eleştirilir |
| **Sabit (sonsuz) büyüme** | Gordon modelinin İNA'ya uyarlanması | Türkiye'de halka arz raporlarında **ağırlıklı olarak tercih edilir** |

> [!ezber] **TVₙ = FSNAₙ₊₁ / (AOSM − g)**; ÖSNA kullanılıyorsa **TVₙ = ÖSNAₙ₊₁ / (kÖS − g)**. n = projeksiyonun son yılı.

> [!bilgi] **Örnek 6.11:** g = %5; FSNA₄ = 840 → TV₃ = 840 / (0,154 − 0,05) = **8.076,92**; ÖSNA₄ = 689,77 → TV₃ = 689,77 / (0,172 − 0,05) = **5.653,85** milyon TL (firma uç değerinin %70'i, hedef yapıyla uyumlu).

## 4. Uç değerde hata riskleri
Uç değer çoğu zaman toplam değerin büyük kısmını (**%40'tan %80'e** kadar) oluşturur; en çok eleştirilen ve **manipülasyona en açık** aşamadır.

> [!ezber] **Büyüme oranı:** hiçbir şirket sonsuza kadar ekonominin **nominal büyüme hızından (veya risksiz faizden)** daha hızlı büyüyemez; olgun sektörlerde bunun altında, **daralan sektörlerde negatif** bile olabilir.
> **Yeniden yatırım tutarlılığı:** en sık hata, g > 0 varsayıp **CAPEX'i amortismana eşit (net yatırım sıfır)** almaktır. Büyüme bedava değildir; uç dönem net yatırımları hedeflenen sermaye getirisiyle (ROC) tutarlı olmalıdır.
> **Normalize son yıl:** son yılda NSYAT ve NİS ihtiyacını boş bırakmak o yılın akımını yapay şişirir ve sonsuza kadar büyüterek değeri olduğundan yüksek gösterir.

## 5. Firma değerinden pay başına değere
İskonto edilmiş FSNA'lar + uç değer = **faaliyet varlıklarının değeri** (operasyonel firma değeri); bu henüz hisse değeri değildir.

> [!ezber] **Adil özsermaye değeri = firma değeri + faaliyet dışı varlıklar − finansal borçlar**
> Faaliyet dışı varlıklar: **atıl nakit**, pazarlanabilir menkul kıymetler, boş arazi, yatırım amaçlı gayrimenkul, finansal iştirakler (güncel piyasa değeriyle).
> Finansal borçlar: banka kredileri, tahviller, finansal kiralama (güncel piyasa değeriyle).
> **Pay başına adil değer** = adil özsermaye değeri / toplam pay adedi.

> [!dikkat] **ÖSNA yaklaşımında** iskonto edilmiş ÖSNA'lar + ÖSNA uç değeri doğrudan **operasyonel özsermaye değerini** verir; borç servisi zaten düşülmüş olduğundan **finansal borçlar tekrar çıkarılmaz** (mükerrer sayım olur). Yalnızca faaliyet dışı varlıklar eklenir.

> [!bilgi] **Örnek 6.12:** FSNA 600 / 700 / 800, AOSM %15,4 → BD 1.566,13; uç değerin BD'si 8.076,92 / 1,154³ = 5.255,67 → firma değeri **6.821,80**. Atıl nakit 200 + yatırım gayrimenkulü 100 eklenir, finansal borç 2.046,54 düşülür → özsermaye **5.075,26** milyon TL; 100 milyon pay → **50,75 TL**. ÖSNA yaklaşımı (kÖS %17,2) da operasyonel özsermaye ≈ 4.775 + 300 ile aynı **50,75 TL**'ye ulaşır.

## 6. Hassasiyet (duyarlılık) analizi
İNA sonuçları **AOSM ve g'ye aşırı duyarlıdır** (aradaki makas daraldıkça değer sonsuza gidebilir). Bu nedenle fiyat tespit raporlarında baz senaryo etrafında AOSM ve uç büyüme oranının (ör. ±%1) değiştirildiği **hassasiyet tabloları** standart hâle gelmiştir.

> [!bilgi] **Örnek 6.13 (pay başına değer, TL):**
> | AOSM \\ g | %4 | %5 | %6 |
> |---|---|---|---|
> | %14,4 | 51,93 | 58,19 | **65,94** (en iyimser) |
> | %15,4 | 45,69 | 50,75 | 56,91 |
> | %16,4 | **40,44** (en kötümser) | 44,62 | 49,59 |
> Düşük AOSM ve yüksek g değeri yükseltir; yüksek AOSM ve düşük g düşürür.

> [!dikkat] Notlarda Örnek 6.13'ün metninde baz senaryo (%15,4 AOSM, %5 g) değeri **54,45 TL** olarak yazılmışken, aynı örneğin tablosunda ve Örnek 6.12'de baz değer **50,75 TL**'dir. Bu baz değer sorulmamaktadır.
`,
  sorular: [
    {
      s: "İNA modelinde iskonto oranı nakit akımıyla tutarlı seçilmelidir. Hangi eşleştirme **doğrudur**?",
      c: ["FSNA → özsermaye maliyeti; ÖSNA → AOSM", "FSNA ve ÖSNA → risksiz faiz", "FSNA → AOSM; ÖSNA → özsermaye maliyeti", "FSNA → vergi öncesi borç maliyeti; ÖSNA → AOSM", "FSNA ve ÖSNA → AOSM"],
      d: 2,
      a: "FSNA tüm sermayedar gruplarına ait olduğu için **AOSM** ile; ÖSNA'da finansman giderleri zaten düşülmüş olduğu için doğrudan **özsermaye maliyeti** ile iskonto edilir.",
      k: "1009 resmi not s. 128"
    },
    {
      s: "Risksiz faiz **%8**, piyasa risk primi **%6**, beta **1,1**; vergi öncesi borç maliyeti **%12**, vergi oranı **%25**; hedef yapı **%60 özsermaye, %40 borç**. AOSM kaçtır?",
      c: ["%12,36", "%13,56", "%11,24", "%14,60", "%13,04"],
      d: 0,
      a: "kÖS = 8 + 1,1 × 6 = %14,6; vergi sonrası kB = 12 × 0,75 = %9. AOSM = 0,60 × 14,6 + 0,40 × 9 = 8,76 + 3,60 = **%12,36**. Vergi öncesi borç maliyeti kullanmak %13,56; ağırlıkları ters almak %11,24 verir.",
      k: "1009 resmi not s. 128-129"
    },
    {
      s: "Uç değerin **çarpan (exit multiple)** yaklaşımıyla hesaplanması notlara göre neden teorik olarak eleştirilir?",
      c: ["Gordon formülünden daha karmaşık olduğu için", "Piyasadaki yanlış fiyatlamaları içsel modele taşıyabileceği için", "Son yıl FAVÖK'ünün bilinememesi nedeniyle", "Yalnızca ÖSNA modellerinde kullanılabildiği için", "Büyüme oranının negatif olmasına izin verdiği için"],
      d: 1,
      a: "Çarpan yaklaşımında son yıl göstergesine emsal çarpanları uygulanır. İNA gibi **içsel** bir modele piyasa çarpanlarını dahil etmek, **piyasadaki olası yanlış fiyatlamaları modele taşıma** riski taşıdığı için eleştirilir.",
      k: "1009 resmi not s. 129"
    },
    {
      s: "Açık tahmin ufkunun son yılında (5. yıl) FSNA **500** milyon TL'dir. Sonrasında FSNA'nın sonsuza kadar **%4** büyümesi bekleniyor; AOSM **%12**'dir. 5. yıl itibarıyla uç değer kaç milyon TL'dir?",
      c: ["6.250", "4.333", "3.250", "4.167", "6.500"],
      d: 4,
      a: "TV₅ = FSNA₆ / (AOSM − g) = 500 × 1,04 / (0,12 − 0,04) = 520 / 0,08 = **6.500** milyon TL. Son yıl FSNA'sını büyütmeden kullanmak 6.250; g'yi paydadan düşmemek 4.333; g'yi AOSM'ye eklemek 3.250 verir.",
      k: "1009 resmi not s. 129"
    },
    {
      s: "Uzun vadeli nominal ekonomik büyümenin **%5** olduğu bir ülkede uç değer büyüme oranı (g) için notlarda hangisi belirtilmiştir?",
      c: ["En az %5 alınmalıdır", "Açık ufuktaki ortalama büyümeye eşit alınmalıdır", "Her zaman pozitif olmalıdır", "AOSM'ye eşit alınabilir", "%5'i aşmamalı; daralan sektörlerde negatif olabilir"],
      d: 4,
      a: "Hiçbir şirket sonsuza kadar ekonominin nominal büyümesinden (veya risksiz faizden) hızlı büyüyemez; g **%5'i aşmamalıdır**. Olgun sektörlerde daha düşük, **daralan sektörlerde negatif** bile olabilir. g'nin AOSM'ye yaklaşması değeri sonsuza taşır.",
      k: "1009 resmi not s. 130"
    },
    {
      s: "Notlara göre uç değer hesabında **en sık yapılan hata** hangisidir?",
      c: ["Büyüme oranını nominal GSYİH büyümesinin altında seçmek", "Uç değeri açık tahmin ufkunun son yılına indirgemek", "g > 0 varsayıp CAPEX'i yalnızca amortisman kadar almak", "Hassasiyet tablosunda AOSM'yi ±%1 değiştirmek", "ÖSNA uç değerini özsermaye maliyetiyle hesaplamak"],
      d: 2,
      a: "En sık hata, şirketin sonsuza kadar **pozitif büyüyeceğini** varsayarken sermaye harcamalarının **yalnızca amortisman kadar** (net yatırım sıfır) olacağını kabul etmektir. Büyüme bedava değildir; uç dönem net yatırımları hedeflenen sermaye getirisiyle tutarlı olmalıdır.",
      k: "1009 resmi not s. 130"
    },
    {
      s: "İskonto edilmiş FSNA'lar ve uç değerden bulunan firma değeri **5.000**; atıl nakit **300**, yatırım amaçlı gayrimenkul **200**, finansal borçlar **1.800** milyon TL; pay sayısı **100 milyon**dur. Pay başına adil değer kaçtır?",
      c: ["32,00 TL", "37,00 TL", "73,00 TL", "50,00 TL", "35,00 TL"],
      d: 1,
      a: "Özsermaye = 5.000 + 300 + 200 − 1.800 = 3.700 milyon TL → pay başına **37,00 TL**. Faaliyet dışı varlıkları unutmak 32,00; gayrimenkulü unutmak 35,00; borcu eklemek 73,00 TL verir.",
      k: "1009 resmi not s. 131"
    },
    {
      s: "Değerleme **ÖSNA** ile yapıldığında operasyonel özsermaye değerinden adil özsermaye değerine geçiş nasıl olur?",
      c: ["Finansal borçlar düşülür, faaliyet dışı varlıklar eklenmez", "Hem finansal borçlar düşülür hem faaliyet dışı varlıklar eklenir", "Finansal borçlar eklenir, nakit düşülür", "Sonuç AOSM ile yeniden iskonto edilir", "Yalnızca faaliyet dışı varlıklar eklenir; borç tekrar düşülmez"],
      d: 4,
      a: "ÖSNA'lar borç servisinden sonra elde edildiği için toplamları doğrudan **operasyonel özsermaye değerini** verir; finansal borçları tekrar çıkarmak **mükerrer sayım** olur. Yalnızca projeksiyona dahil edilmemiş **faaliyet dışı varlıklar** (atıl nakit, iştirakler vb.) eklenir.",
      k: "1009 resmi not s. 131"
    }
  ]
});
