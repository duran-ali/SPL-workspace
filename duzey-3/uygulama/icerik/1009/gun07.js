SPL.gun("1009", 7, {
  okuma: `
## Bugünün haritası
Getirinin yanındaki ikinci özellik: **risk**. Risk ile belirsizlik arasındaki farkı, tek bir varlığın riskini ölçen **varyans** ve **standart sapmayı** (anakütle, örneklem ve olasılık dağılımı için), ayrıca yalnız "kötü sürprizleri" ölçen **semivaryansı (aşağı yönlü sapma)** öğreniyoruz.

1. Risk ve belirsizlik
2. Varyans ve standart sapma
3. Örneklem varyansı ve serbestlik derecesi
4. Olasılık dağılımı verildiğinde standart sapma
5. Semivaryans ve aşağı yönlü sapma

---

## 1. Risk ve belirsizlik
- Günlük dilde risk istenmeyen olayları anlatır; Latince kökeni ise **şans/tesadüf** anlamına gelir ve hem iyi hem kötü yönde kullanılır. Esas olan, **beklenenden farklı sonuçların ortaya çıkma ihtimalidir**.

> [!ezber] **Risk:** kişi, gelecekteki olayların alternatif sonuçlarının olasılık dağılımını **objektif** olarak belirleyebilir.
> **Belirsizlik:** **subjektif** olasılık dağılımı içerir; kişinin olasılıkların dağılımı hakkında hiçbir bilgisi yoktur.
> Belirsizlik, matematiksel ve istatistiksel yöntemlerle **riskli duruma dönüştürülebilir**.

- Riskin en yaygın ölçüsü **varyans** ya da onun karekökü olan **standart sapmadır**.

## 2. Varyans ve standart sapma
**Varyans**, getirilerin aritmetik ortalama etrafındaki dağılımının ölçüsüdür. Varyansı yüksek bir varlığın getirileri **zor tahmin edilir**; varlık **risklidir**.

> [!ezber] **Anakütle (tüm getiriler):** σ² = Σ (Rₜ − μ)² / T  σ = √σ²
> **Örneklem:** s² = Σ (Rₜ − R̄)² / **(T − 1)**  s = √s²
> Tüm getiriler için **σ**, örneklem için **s** gösterimi kullanılır.

## 3. Örneklem varyansı ve serbestlik derecesi
- Örneklem varyansında önce R̄ hesaplanır; ortalama ve T − 1 gözlem biliniyorsa sonuncusu kendiliğinden bulunur. Bir bilgi noktası (**serbestlik derecesi**) kaybedilir.
- **T − 1'e bölmek**, örneklem varyansının anakütle varyansının **yansız (yanlı olmayan)** tahmini olmasını sağlar.

> [!bilgi] **Örnek 2.6:** Bir fonun 5 aylık getirileri %3, −%1, %4, %2, %0.
> - R̄ = 8 / 5 = **%1,6**
> - Kareli sapmalar: 1,96 + 6,76 + 5,76 + 0,16 + 2,56 = **17,2**
> - s² = 17,2 / (5 − 1) = **4,3**; s = √4,3 ≈ **%2,07**

## 4. Olasılık dağılımı verildiğinde
> [!ezber] **Kesikli rastgele değişkende: σ = √[Σ pᵢ × (rᵢ − μ)²]** (μ = E(r))

> [!bilgi] **Örnek 2.10:** %60 olasılıkla %10, %40 olasılıkla %5 getiri.
> E(r) = 0,6 × 0,10 + 0,4 × 0,05 = **%8**
> σ = √[0,60 × (0,10 − 0,08)² + 0,40 × (0,05 − 0,08)²] ≈ **0,0245 (%2,45)**

## 5. Semivaryans (aşağı yönlü sapma)
- Standart sapma, ortalamanın hem üstündeki hem altındaki sapmaları dikkate alır; **yukarı ve aşağı yönlü dalgalanmaları simetrik** ölçer. İstatistiksel ve matematiksel özellikleri onu en yaygın dağılım ölçüsü yapar.
- Ama pek çok yatırımcı yalnız **aşağı yönlü** oynaklıkla ilgilenir: endişe kaynağı ortalamanın veya **minimum hedef getirinin altında** kalan getirilerdir. Uygulamada ortalama yerine çoğu zaman yatırımcının belirlediği **hedef getiri (H)** esas alınır.

> [!ezber] **Semivaryans (hedef yarı sapma):** hedef değerin **altında kalan** gözlemlerin hedef çevresindeki yayılımını ölçer.
> **S_aşağı = √[ Σ (Rᵢ − H)² / T ]** (toplam yalnız **Rᵢ ≤ H** olan gözlemler için alınır; T: **toplam** gözlem sayısı)

> [!bilgi] **Örnek 2.7:** Getiriler %3, −%1, %4, %2, %0; hedef H = %1.
> - Hedefin altında kalanlar: −%1 ve %0 → (−2)² = 4, (−1)² = 1
> - S_aşağı = √[(4 + 1) / 5] = √1 = **%1**: fon, hedefin altına düştüğü aylarda hedef çevresinde yaklaşık 1 puanlık olumsuz sapma gösterir.
`,
  sorular: [
    {
      s: "Notlara göre **risk** ile **belirsizlik** arasındaki temel fark hangisidir?",
      c: ["Riskte olasılıklar objektif, belirsizlikte subjektiftir", "Risk yalnız kötü sonuçları, belirsizlik yalnız iyi sonuçları anlatır", "Belirsizlik varyansla ölçülür, risk ölçülemez", "Risk kısa dönemde, belirsizlik uzun dönemde ortaya çıkar", "İkisi aynı kavramdır ve birbirinin yerine kullanılır"],
      d: 0,
      a: "Riskte kişi alternatif sonuçların olasılık dağılımını **objektif** olarak belirleyebilir; belirsizlik ise **subjektif** olasılık dağılımı içerir. Belirsizlik, matematiksel ve istatistiksel yöntemlerle riskli duruma dönüştürülebilir.",
      k: "1009 resmi not s. 28"
    },
    {
      s: "Bir varlığın getiri **varyansının yüksek** olması neyi gösterir?",
      c: ["Getirilerin ortalamaya çok yakın seyrettiğini", "Varlığın risksiz olduğunu", "Getirilerinin zor tahmin edildiğini", "Getirilerin normal dağılmadığını kesin olarak", "Varlığın beklenen getirisinin yüksek olduğunu"],
      d: 2,
      a: "Varyans, getirilerin aritmetik ortalama etrafındaki dağılımının ölçüsüdür. Varyansın yüksek olması, getirilerin **tahmin edilmesinin güç** olduğunu ve varlığın **riskli** bir yatırım olduğunu gösterir.",
      k: "1009 resmi not s. 28"
    },
    {
      s: "Bir hissenin 5 aylık getirileri **%4, −%2, %6, %0 ve %2**'dir. Bu getirilerin **örneklem varyansı** kaçtır (%² cinsinden)?",
      c: ["8,0", "10,0", "3,16", "2,0", "40,0"],
      d: 1,
      a: "R̄ = 10 / 5 = %2. Kareli sapmalar: 4 + 16 + 16 + 4 + 0 = 40. Örneklem varyansı T − 1'e bölünür: s² = 40 / 4 = **10**. 8,0 anakütle varyansıdır (40 / 5); 3,16 ise örneklem standart sapmasıdır.",
      k: "1009 resmi not s. 28-29"
    },
    {
      s: "Örneklem varyansı hesaplanırken paydada T yerine **T − 1** kullanılmasının nedeni hangisidir?",
      c: ["Hesabı kolaylaştırmak", "Aşağı yönlü sapmaları hesaptan ayıklamak", "Uç gözlemleri veri setinden çıkarmak", "Yansız bir anakütle tahmini elde etmek", "Getirileri yıllıklandırmak"],
      d: 3,
      a: "Önce örneklem ortalaması hesaplandığı için bir **serbestlik derecesi** kaybedilir; bağımsız bilgi sayısı T − 1'e iner. T − 1'e bölmek, örneklem varyansının anakütle varyansının **yansız (yanlı olmayan) tahmini** olmasını sağlar.",
      k: "1009 resmi not s. 29"
    },
    {
      s: "Bir hissenin getirisi **%30** olasılıkla **%25**, **%70** olasılıkla **%5** olacaktır. Getirinin standart sapması yaklaşık yüzde kaçtır?",
      c: ["%11,00", "%14,14", "%9,17", "%8,40", "%20,00"],
      d: 2,
      a: "E(r) = 0,3 × 25 + 0,7 × 5 = %11. σ = √[0,3 × (25 − 11)² + 0,7 × (5 − 11)²] = √(58,8 + 25,2) = √84 ≈ **%9,17**.",
      k: "1009 resmi not s. 29, 34"
    },
    {
      s: "Standart sapmanın yanında **semivaryans** gibi aşağı yönlü risk ölçülerinin kullanılmasının nedeni hangisidir?",
      c: ["Standart sapmanın yalnız yukarı yönlü sapmaları ölçmesi", "Yatırımcıların asıl endişesinin hedef altı getiriler olması", "Semivaryansın matematiksel özelliklerinin standart sapmadan iyi olması", "Standart sapmanın örneklem verisiyle hesaplanamaması", "Semivaryansın tüm gözlemleri eşit ağırlıkla kullanması"],
      d: 1,
      a: "Standart sapma yukarı ve aşağı yönlü sapmaları **simetrik** ölçer. Pek çok yatırımcı ise asıl olarak ortalamanın veya **minimum hedef getirinin altında kalan** getirilerden endişe eder; semivaryans bu \"kötü sürprizleri\" ölçer. Matematiksel özellikleri nedeniyle en yaygın ölçü yine standart sapmadır.",
      k: "1009 resmi not s. 30"
    },
    {
      s: "Bir fonun 5 aylık getirileri **%2, −%3, %5, −%1 ve %1**'dir. Hedef getiri **H = %0** ise notlardaki formülle aşağı yönlü sapma yaklaşık kaçtır?",
      c: ["%1,41", "%2,00", "%1,00", "%3,16", "%2,24"],
      d: 0,
      a: "Hedefin altında kalanlar −%3 ve −%1: (−3)² + (−1)² = 10. Toplam gözlem sayısına bölünür: √(10 / 5) = √2 ≈ **%1,41**. Yalnız iki gözleme bölmek (√5 ≈ %2,24) notlardaki formüle uymaz.",
      k: "1009 resmi not s. 30"
    },
    {
      s: "Notlardaki semivaryans formülünde hangi gözlemler kareli sapma toplamına dahil edilir?",
      c: ["Ortalamanın üstündeki tüm getiriler", "Tüm getiriler, ortalamaya göre", "Yalnızca en düşük ve en yüksek getiriler", "Hedefin altında veya ona eşit getiriler", "Hedef getirinin üstündeki getiriler"],
      d: 3,
      a: "Hedef yarı sapmada toplam yalnız **Rᵢ ≤ H** koşulunu sağlayan, yani hedefin altında (veya ona eşit) kalan gözlemler için alınır; sapmalar ortalamaya değil **hedefe (H)** göre ölçülür.",
      k: "1009 resmi not s. 30"
    }
  ]
});
