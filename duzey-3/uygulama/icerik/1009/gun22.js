SPL.gun("1009", 22, {
  okuma: `
## Bugünün haritası
**Gelir yaklaşımının** ilk aracı: **Temettü İskonto Modeli (TİM)**. Çok dönemli tutma süresi, **Gordon sabit büyüme modeli**, büyüme oranının tahmini, **büyüme fırsatlarının bugünkü değeri (BFBD)**, **iki aşamalı model**, **H-modeli**, üç aşamalı modeller ve TİM'in sınırlılıkları.

1. Gelir yaklaşımı ve TİM'in temeli
2. Tek ve çok dönemli tutma süresi
3. Gordon sabit büyüme modeli
4. Büyüme fırsatlarının bugünkü değeri (BFBD)
5. Çok aşamalı modeller: iki aşamalı, H-modeli, üç aşamalı
6. Dikkat edilmesi gerekenler

---

## 1. Gelir yaklaşımı ve TİM
- **Gelir yaklaşımı:** "bir varlık gelir sağladığı sürece bir değere sahiptir"; şirketin değeri gelecekteki tahmini nakit girişlerinin bugünkü değeridir. Yöntemleri: **indirgenmiş kâr payları** ve **indirgenmiş nakit akımları**.
- **TİM:** hissenin içsel değeri, ömrü boyunca ödeyeceği **tüm temettülerin bugünkü değerleri toplamıdır**. Temettü ödemeyen ya da düzensiz ödeyen şirketlerde kullanımı kısıtlıdır; **olgun, istikrarlı, düzenli kâr payı dağıtan** şirketlerde güçlüdür.

## 2. Tutma süresi
> [!ezber] **n dönem:** F₀ = D₁/(1 + r) + D₂/(1 + r)² + … + Dₙ/(1 + r)ⁿ + Fₙ/(1 + r)ⁿ
> n → ∞ iken satış fiyatının bugünkü değeri sıfıra yaklaşır: **F₀ = Σ Dₜ/(1 + r)ᵗ** (genel TİM).

> [!bilgi] **Örnek 6.1:** Temettüler 2; 2,20; 2,40 TL; 3. yıl sonunda satış 40 TL; r = %15 → F₀ = 1,74 + 1,66 + 1,58 + 26,30 = **31,28 TL**.

Sonsuz temettüyü tek tek tahmin etmek imkânsız olduğundan basitleştirilmiş versiyonlar geliştirilmiştir: **sabit büyüme** ve **çok aşamalı büyüme** modelleri.

## 3. Gordon sabit büyüme modeli
> [!ezber] **F₀ = D₁ / (r − g)**, D₁ = D₀(1 + g)
> D₁: **gelecek yıl** ödenecek temettü; r: gerekli getiri; g: sabit büyüme.
> Koşul: **r > g**. g ≥ r ise payda sıfır/negatif olur, değer sonsuz çıkar; ekonomik olarak anlamsızdır.

- **r** genellikle **FVFM** ile tahmin edilir. **g** modelin en hassas girdisidir: sonsuza kadar sürdürülebilir olmalı, genellikle uzun vadeli **nominal GSYİH büyümesine yakın veya altında** alınır.
- **g = dağıtılmayan kâr oranı (1 − temettü oranı) × ÖSK**; ÖSK'nın sabit ve yeni yatırımların da aynı ÖSK'ya sahip olduğu varsayımıyla.

> [!bilgi] **Örnek 6.2:** D₀ = 4 TL, r_f %10, piyasa risk primi %6, β 1,5, g %8 → r = 10 + 1,5 × 6 = **%19**; D₁ = 4,32 TL; F₀ = 4,32 / 0,11 = **39,27 TL**. Piyasa fiyatı bundan çok düşükse (ör. 20 TL) ucuz, çok yüksekse (ör. 60 TL) pahalı.

> [!ezber] Gordon modeli **uygun:** olgun ve büyük ölçekli, istikrarlı temettü politikası olan, büyümesi ekonomiye yakın şirketler.
> **Uygun değil:** yüksek ve değişken büyümeli genç teknoloji şirketleri; kazancı dalgalı döngüsel şirketler.
> Sonuçlar **r ve g'ye aşırı duyarlıdır** → farklı r ve g senaryolarıyla **duyarlılık analizi** önerilir.

## 4. Büyüme fırsatlarının bugünkü değeri (BFBD / PVGO)
Yeni yatırımların getirisi (ÖSK) beklenen getiriden yüksekse, kâr payı dağıtım oranını düşürüp yatırım yapmak hisse değerini **artırır**.

> [!bilgi] **G şirketi:** k = %15, yatırım getirisi (ÖSK) %25, HBK₁ = 8,33 TL, temettü 5 TL → dağıtım oranı %60, **tekrar yatırım oranı (b) %40**.
> g = ÖSK × b = 0,25 × 0,40 = **%10**.
> Büyümesiz (tüm kâr dağıtılırsa) değer = 8,33 / 0,15 = **55,5 TL**; büyümeyle P₀ = 5 / (0,15 − 0,10) = **100 TL**.
> Fark **44,5 TL = BFBD**. İlk yıl yeniden yatırılan 3,33 TL yılda 0,83 TL getirir: NBD₁ = −3,33 + 0,83/0,15 ≈ 2,2 TL; bu NBD'ler her yıl %10 büyür → BFBD = 2,2 / (0,15 − 0,10) = 44,5 TL. BFBD fiyatın büyük kısmını (%44) oluşturduğu için G bir **büyüme hissesidir**.

> [!ezber] **P₀ = HBK₁/k + BFBD**
> P₀ > HBK₁/k → piyasa yatırımların **pozitif katma değer** (kârlı büyüme) yaratmasını bekliyor.
> P₀ = HBK₁/k → yeni yatırımların getirisi k'ya eşit; **ek değer yok**.
> P₀ < HBK₁/k → yatırımların getirisi k'nın altında; **değer yıkımı** bekleniyor.

> [!bilgi] **Örnek 6.3:** X (105 TL, k %8, HBK₁ 6), Y (90 TL, %10, 7,5), Z (45 TL, %15, 5). Büyümesiz değerler 75 / 75 / 33,33 → BFBD 30 / 15 / 11,67 TL → fiyat içindeki pay **%28,6 / %16,7 / %25,9**. Büyüme fırsatının payı en yüksek olan **X**'tir.

## 5. Çok aşamalı modeller
**İki aşamalı model:** ilk aşamada (genellikle **5–10 yıl**) temettüler yüksek bir gₛ ile, sonra sonsuza kadar uzun vadeli gₗ ile büyür. Değer = ilk aşama temettülerinin BD'si + **terminal değerin** BD'si; terminal değer ilk aşamanın son yılı (n) itibarıyla Dₙ₊₁/(r − gₗ) ile bulunur ve **n yıl** iskonto edilir.

> [!bilgi] **Örnek 6.4:** D₀ = 1 TL; 4 yıl %20, sonra %7; r = %15. İlk aşama BD = 1,04 + 1,09 + 1,14 + 1,19 = 4,46 TL. D₅ = 2,23 TL; TD₄ = 2,23 / 0,08 = 27,88 TL; BD = 27,88 / 1,15⁴ = 15,94 TL. **F₀ = 20,40 TL**.

**H-modeli:** İki aşamalı modelin eleştirisi, büyümenin **aniden** düşmesidir. H-modeli gₛ'nin **2H** yılda **doğrusal** olarak gₗ'ye indiğini varsayar.

> [!ezber] **F₀ = D₀(1 + gₗ)/(r − gₗ) + D₀ × H × (gₛ − gₗ)/(r − gₗ)**; H = yüksek büyüme döneminin **yarısı** (10 yıllık düşüşte H = 5).
> İlk terim normal Gordon değeri, ikinci terim yüksek büyümenin **ek değeridir**.

> [!bilgi] **Örnek 6.5:** D₀ = 2, r = %12, gₗ = %6, gₛ = %14, 2H = 8 (H = 4): 2,12 / 0,06 = 35,33 + (2 × 4 × 0,08) / 0,06 = 10,67 → **46,00 TL**.

**Üç aşamalı modeller:** (1) yüksek büyüme, (2) yavaşlayan geçiş, (3) olgunluk/istikrarlı büyüme; başlangıçta çok yüksek büyüyen şirketler için kullanışlıdır.

> [!dikkat] Çok aşamalı modellerde **iç tutarlılık kuralı:** yüksek büyüme aşamasında yatırım ihtiyacı fazla olduğundan **temettü dağıtım oranı düşük**, şirket olgunlaştıkça **kademeli olarak artan** olmalıdır. Büyüme düşerken dağıtım oranını sabit bırakmak değerleme hatasına yol açar.

## 6. Dikkat edilmesi gerekenler
TİM temettü ödemeyen şirketlere doğrudan uygulanamaz; istikrarsız temettü politikasında g'yi tahmin etmek zordur. En iyi sonuç, şirketin yaşam döngüsüne uygun versiyonun seçilmesi ve **İNA veya piyasa çarpanlarıyla çapraz kontrol** edilmesiyle elde edilir.
`,
  sorular: [
    {
      s: "Bir hissenin önümüzdeki 2 yıl **3,00 TL** ve **3,30 TL** temettü ödemesi ve 2. yıl sonunda **50 TL**'den satılması bekleniyor. Gerekli getiri **%12** ise hissenin bugünkü değeri yaklaşık kaçtır?",
      c: ["45,17 TL", "44,88 TL", "40,90 TL", "56,30 TL", "42,54 TL"],
      d: 0,
      a: "F₀ = 3/1,12 + 3,30/1,12² + 50/1,12² = 2,68 + 2,63 + 39,86 ≈ **45,17 TL**. Tüm akışları 2 yıl iskonto etmek 44,88; satış fiyatını 3 yıl iskonto etmek 40,90; hiç iskonto etmemek 56,30; ikinci temettüyü unutmak 42,54 TL verir.",
      k: "1009 resmi not s. 116"
    },
    {
      s: "En son ödenen temettü **2,50 TL**, sabit büyüme **%6**'dır. Risksiz faiz **%8**, piyasa risk primi **%5**, beta **1,2**'dir. Gordon modeline göre hissenin içsel değeri kaçtır?",
      c: ["31,25 TL", "18,93 TL", "33,13 TL", "13,25 TL", "37,86 TL"],
      d: 2,
      a: "r = 8 + 1,2 × 5 = %14; D₁ = 2,50 × 1,06 = 2,65 TL; F₀ = 2,65 / (0,14 − 0,06) = **33,13 TL**. D₀ ile hesaplamak 31,25; büyümeyi paydada unutmak 18,93; r ile g'yi toplamak 13,25; betayı yok sayıp r = %13 almak 37,86 TL verir.",
      k: "1009 resmi not s. 117"
    },
    {
      s: "Bir şirket kârının **%30**'unu temettü olarak dağıtmakta, özsermaye kârlılığı (ÖSK) **%15**'tir. Notlardaki yaklaşıma göre sürdürülebilir büyüme oranı kaçtır?",
      c: ["%4,5", "%15,0", "%30,0", "%21,4", "%10,5"],
      d: 4,
      a: "g = dağıtılmayan kâr oranı × ÖSK = (1 − 0,30) × 0,15 = **%10,5**. Dağıtım oranıyla çarpmak (0,30 × 0,15) %4,5 verir; büyüme, **şirkette tutulan** kâr oranına bağlıdır.",
      k: "1009 resmi not s. 117"
    },
    {
      s: "Bir hissenin fiyatı **80 TL**, gelecek yıl hisse başına kazanç beklentisi **6 TL** ve beklenen getiri **%12**'dir. Büyüme fırsatlarının bugünkü değerinin (BFBD) fiyat içindeki payı kaçtır?",
      c: ["%37,5", "%60,0", "%62,5", "%25,0", "%7,5"],
      d: 0,
      a: "Büyümesiz değer = HBK₁/k = 6 / 0,12 = 50 TL; BFBD = 80 − 50 = 30 TL; pay = 30 / 80 = **%37,5**. BFBD'yi büyümesiz değere bölmek %60; büyümesiz değerin payını almak %62,5 verir.",
      k: "1009 resmi not s. 119-120"
    },
    {
      s: "Bir hissenin piyasa fiyatı, büyüme beklentisi olmayan temel değerinin (**HBK₁/k**) **altındadır**. Notlara göre piyasa bu durumda neyi öngörmektedir?",
      c: ["Yeni yatırımların getirisinin k'ya tam olarak eşit olacağını", "Şirketin kârlı büyüme ile pozitif katma değer yaratacağını", "Şirketin tüm kârını dağıtacağını ve büyümeyeceğini", "Yatırımların k'nın altında getiriyle değer yıkacağını", "Beklenen getirinin büyüme oranından düşük olduğunu"],
      d: 3,
      a: "P₀ < HBK₁/k ise BFBD negatiftir: piyasa, potansiyel yatırımların **beklenen getiriden (k) daha düşük** getiri sağlayıp **değer yıkımı** yaratacağını öngörür. P₀ > HBK₁/k kârlı büyümeyi, eşitlik ise ek değer olmadığını gösterir.",
      k: "1009 resmi not s. 119"
    },
    {
      s: "Son temettü **1 TL**'dir. Temettülerin **2 yıl** boyunca **%20**, sonra sonsuza kadar **%5** büyümesi bekleniyor. Gerekli getiri **%12** ise iki aşamalı modele göre hissenin değeri yaklaşık kaçtır?",
      c: ["17,59 TL", "18,62 TL", "21,60 TL", "2,22 TL", "19,44 TL"],
      d: 4,
      a: "D₁ = 1,20; D₂ = 1,44; D₃ = 1,44 × 1,05 = 1,512. TD₂ = 1,512 / 0,07 = 21,60 TL. F₀ = 1,20/1,12 + 1,44/1,12² + 21,60/1,12² = 1,07 + 1,15 + 17,22 ≈ **19,44 TL**. Terminal değeri 3 yıl iskonto etmek 17,59; D₃ yerine D₂ kullanmak 18,62 TL verir.",
      k: "1009 resmi not s. 120-121"
    },
    {
      s: "Son temettü **2 TL**, gerekli getiri **%11**, uzun vadeli büyüme **%5**'tir. Mevcut **%13**'lük büyümenin **10 yıl** içinde doğrusal olarak %5'e inmesi bekleniyor. H-modeline göre değer kaçtır?",
      c: ["48,33 TL", "35,00 TL", "61,67 TL", "41,67 TL", "46,67 TL"],
      d: 0,
      a: "H = 10 / 2 = 5. F₀ = 2 × 1,05 / 0,06 + 2 × 5 × (0,13 − 0,05) / 0,06 = 35,00 + 13,33 = **48,33 TL**. H'yi 10 almak 61,67; ek değeri unutmak 35,00; ilk terimde D₀ kullanmak 46,67 TL verir.",
      k: "1009 resmi not s. 121"
    },
    {
      s: "Çok aşamalı temettü modellerinde **büyüme oranı ile temettü dağıtım oranı** arasındaki iç tutarlılık kuralı nedir?",
      c: ["Dağıtım oranı tüm aşamalarda sabit tutulmalıdır", "Yüksek büyüme aşamasında dağıtım oranı yüksek olmalıdır", "Dağıtım oranı büyüme oranından bağımsız olarak seçilmelidir", "Yüksek büyümede düşük olmalı, olgunlaştıkça kademeli artmalıdır", "Olgunluk aşamasında dağıtım oranı sıfıra indirilmelidir"],
      d: 3,
      a: "Yüksek büyüme aşamasında yatırım için nakit ihtiyacı fazla olduğundan **dağıtım oranı düşük** olmalı; şirket olgunlaşıp büyüme düştükçe yatırım ihtiyacı azalır ve dağıtım oranı **kademeli olarak artmalıdır**. Büyüme düşerken oranı sabit bırakmak yanıltıcı değerlere yol açar.",
      k: "1009 resmi not s. 122"
    }
  ]
});
