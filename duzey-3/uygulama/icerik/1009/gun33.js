SPL.gun("1009", 33, {
  okuma: `
## Bugünün haritası
Bölüm 8'in son günü: **swap oranları ve swap makası**, iki özel tahvil türü (**enflasyona dayalı** ve **değişken faizli** tahviller) ve kısa vadeli **bonoların** değerlemesi.

1. Referans faizler ve swap eğrisi
2. Swap makası ile fiyatlama ve kredi primi
3. Enflasyona dayalı tahviller (EDT)
4. Değişken faizli tahviller (DFT)
5. Bono ve değerlemesi

---

## 1. Referans faizler ve swap eğrisi
- Bankalar arası piyasaların faizleri gösterge olarak kullanılabilir: **LIBOR**, **SOFR** (Secured Overnight Financing Rate), **EURIBOR**. Türkiye'de swap işlemlerinde referans faiz **TLREF**'tir (Turkish Lira Overnight Reference Rate).
- Bu faizler özellikle swap fiyatlamasında **değişken faiz ödemelerini** belirlemekte kullanılır: değişken taraf "LIBOR + 50 bp" ise nosyonel tutar üzerinden referans faiz + 50 baz puan ödenir.
- **Swap eğrisi:** vadeye göre swap oranlarının eğrisi. Normal koşullarda **pozitif eğimlidir** (uzun vadede risk daha yüksek); **durgunluk beklentisinde** ya da kısa vadeli riskler belirginleşince **negatif eğimli** olabilir.

> [!ezber] **Swap faizleri risksiz mi?**
> Tamamen risksiz değildir; düşük de olsa **karşı taraf riski** taşır. Ama **likidite ve piyasa derinliği** sayesinde çoğu zaman devlet tahvillerinden **daha saf bir faiz beklentisi göstergesi** sayılır.
> Swap eğrisi piyasanın genel durumunu gösterdiği için özellikle **kredi riskinin ölçümünde** gösterge olarak uygundur; swap piyasası derinleştikçe tahvil fiyatlarına risk primi daha doğru yansır.

## 2. Swap makası ile fiyatlama ve kredi primi
- Fiyatlamada her vadenin **spot faizine o vadenin swap makası eklenir** ve nakit akışları bu oranla iskonto edilir. Notlardaki örnekte spot %15 / %15,25 / %16,50, swap makası %0,50 / %1,00 / %1,75 → iskonto oranları **%15,5 / %16,25 / %18,25**; fiyat ≈ **65,99 TL**.
- **Kredi primi:** 2 yıllık referans (swap) oranı 15,25 + 1,00 = **%16,25**; aynı vadeli tahvilin verimi **%17** ise kredi primi **75 baz puan** → tahvil piyasanın **üzerinde** bir kredi riski taşıyor.

> [!dikkat] Swap fiyatlama örneğinde kupon
> Metin tahvili "yıllık kupon ödemeli ve **%5** kuponlu" diye tanımlıyor, ama hesapta kupon **2,5 TL** (102,5 vadede) kullanılmış; 65,99 TL bu 2,5'lik akışlarla çıkıyor. %5 kuponla aynı oranlar ≈ 71,53 TL verirdi. Bu fiyat sorulmadı; yöntemi (spot + swap makası) bilin.

> [!bilgi] Örnek 8.19: Swap makası (s. 195)
> Devlet tahvili 5 yıl %18, 10 yıl %21; swap makasları 5 yıl %1,25, 10 yıl %2,00; kurumsal tahvil 7 yıl %24.
> - Swap oranları: 5 yıl 18 + 1,25 = **%19,25**; 10 yıl 21 + 2 = **%23**
> - 7 yıla enterpolasyon: 0,6 × 19,25 + 0,4 × 23 = **%20,75**
> - Kurumsal tahvilin swap makası: 24 − 20,75 = **%3,25**

## 3. Enflasyona dayalı tahviller (EDT, inflation-linked bonds)
- Geleneksel tahviller sabit getirili olduğu için **enflasyona dirençleri zayıftır**; enflasyon yükselince reel değer kaybı olur. EDT'lerin nakit akışları **fiyat endeksindeki değişime** uyarlanır; böylece reel kayıp ortadan kalkar ve enflasyon karşısındaki **volatilite azalır**.
- Tarihsel olarak EDT'lerin **hisse senetleriyle korelasyonu** geleneksel tahvillerden **yüksektir**: getiri potansiyeli daha yüksek, **çeşitlendirme özelliği daha düşüktür**.

> [!ezber] **Koruma üç şekilde olur:** kupon üzerinden, anapara üzerinden ya da ikisi birden.
> Örnek: 100 TL nominal, %5 kupon (5 TL), TÜFE %20:
> - **Kupon** endekslenirse yeni kupon **6 TL**.
> - **Anapara** endekslenirse anapara **120 TL** olur ve %5 kupon da **6 TL**'ye çıkar.

- Yaygın örnekler: **ABD: TIPS** (Treasury Inflation-Protected Securities), **Birleşik Krallık: Index-linked Gilts**, **Euro Bölgesi: Euro Area Inflation-Linked Bonds**.
- Türkiye'de **TÜFE'ye dayalı devlet tahvillerinde hem anapara hem kupon** TÜFE ile güncellenir.
- Notlardaki grafikte Covid-19 sonrası enflasyonla TIPS endeksi geleneksel tahvil endeksinden **daha iyi** performans göstermiştir.

## 4. Değişken faizli tahviller (DFT, floating rate notes)
- Nakit akışları **piyasa referans faizine** göre yeniden belirlenen borçlanma araçları.

> [!ezber] **İki marj**
> - **Kotasyon marjı (QM, quoted margin):** referans faize eklenip **kuponu** belirleyen risk primi; **ihraç sırasında** belirlenir.
> - **İskonto marjı (DM, discount margin):** referans faize eklenip nakit akışlarını **bugüne indirgemekte** kullanılan risk primi.
> - Referans olarak LIBOR, EURIBOR, TLREF gibi **üç aylık** faizler kullanılır; kupon oranı **her dönemin başında sıfırlanır**.

> [!ezber] **Fiyat ve kredi riski**
> | Durum | Tahvil fiyatı | İhraççının kredi riski |
> |---|---|---|
> | QM = DM | Başa baş | Sabit |
> | QM > DM | Primli | Azalmış |
> | QM < DM | İskontolu | Artmış |

- Örnek: kotasyon marjı REF + %1, iskonto marjı REF + %0,75 → DM < QM → ihraççının kredi riski **düşmüş**.
- **Örnek 8.20 (s. 197):** 1.000 TL nominal, 2 yıl, QM = REF + %1,50, DM = REF + %2,00, referans %12. Notlar dönem kuponunu (0,12 + 0,015)/8 × 1.000 = 16,875 TL, iskonto oranını 1 + 0,14/8 = 1,0175 alıp 8 dönemle değeri **995,37 TL** buluyor. DM > QM olduğu için tahvil **iskontolu** (nominalin altında).

> [!dikkat] Örnek 8.20'de dönem sayısı
> Kuponların **3 ayda bir** ödendiği söyleniyor (2 yılda 8 dönem); bu durumda yıllık oran 4'e bölünmeliydi (kupon 33,75 TL, değer ≈ 991,41 TL). Notlar oranı 2 × 4 = 8'e bölmüş. Hangisiyle hesaplansa da **DM > QM → iskontolu** sonucu değişmez; sayı sorulmadı.

## 5. Bono
- **Bono:** devletin, finansal kurumların ve şirketlerin **kısa vadeli** nakit ihtiyacı için çıkardığı, vadesi **bir yıldan kısa** araç. Devletinki **hazine bonosu**, bankalarınki **banka bonosu**, şirketlerinki **finansman bonosu**; mantık aynı olduğu için değerleme de aynıdır.
- **Kupon ödemez**; **iskontolu** satılır ve vadede nominal değer ödenir.

> [!ezber] **Bono değeri**
> - Genel formül (bileşik): P₀ = ND / (1 + r)^(n/365)
> - **Türkiye'de hazine bonoları basit faizle:** P₀ = ND / (1 + r × n / 365)
> Örnek: 1.000 TL, 91 gün, %11 → bileşik **974,32 TL**; Türkiye'deki basit faiz yöntemiyle **973,31 TL**.
`,
  sorular: [
    {
      s: "Notlara göre **Türkiye'de swap işlemlerinde** referans faiz olarak hangisi kullanılmaktadır?",
      c: ["TLREF", "SOFR", "EURIBOR", "LIBOR", "TÜFE"],
      d: 0,
      a: "Türkiye'de swap işlemleri için referans faiz **TLREF**'tir (Turkish Lira Overnight Reference Rate). LIBOR, SOFR ve EURIBOR bankalar arası piyasalarda gösterge olarak kullanılan diğer faizlerdir; TÜFE ise enflasyona dayalı tahvillerin endeksidir.",
      k: "1009 resmi not s. 192"
    },
    {
      s: "Swap eğrisi için hangisi doğrudur?",
      c: ["Swap faizleri karşı taraf riski taşımadığı için tamamen risksizdir", "Normalde pozitif eğimlidir; durgunluk beklentisinde negatif eğimli olabilir", "Her zaman devlet tahvili eğrisiyle aynı eğimdedir", "Kredi riskinin ölçümünde gösterge olarak kullanılamaz", "Normal koşullarda negatif eğimlidir; büyüme beklentisi oluşunca pozitif eğimli olur"],
      d: 1,
      a: "Swap eğrisi normal koşullarda **pozitif eğimlidir** (uzun vadede risk daha yüksek); **durgunluk beklentisinde** ya da kısa vadeli riskler belirginleşince **negatif eğimli** olabilir. Swap faizleri düşük de olsa **karşı taraf riski** taşır; yine de kredi riskinin ölçümünde gösterge olarak uygundur.",
      k: "1009 resmi not s. 193"
    },
    {
      s: "Swap faizlerinin çoğu zaman devlet tahvillerinden **daha saf bir faiz beklentisi göstergesi** sayılmasının nedeni notlara göre nedir?",
      c: ["Hiçbir risk taşımamaları", "Merkez bankasınca belirlenmeleri", "Kupon ödemesi içermemeleri", "Enflasyona endeksli olmaları", "Likidite ve piyasa derinliği"],
      d: 4,
      a: "Swap faizleri tamamen risksiz değildir, düşük de olsa **karşı taraf riski** taşır. Ama **likidite ve piyasa derinliği** nedeniyle çoğu zaman devlet tahvillerinden daha saf bir faiz beklentisi göstergesi kabul edilir.",
      k: "1009 resmi not s. 193"
    },
    {
      s: "Devlet tahvili verimleri 3 yıl için %10, 8 yıl için %14; swap makasları 3 yıl için %1, 8 yıl için %2'dir. **5 yıllık** kurumsal tahvilin verimi **%16** ise kurumsal tahvilin **swap makası** kaçtır?",
      c: ["%2,50", "%3,00", "%4,00", "%4,40", "%5,00"],
      d: 1,
      a: "Swap oranları: 3 yıl 10 + 1 = %11; 8 yıl 14 + 2 = %16. 5 yıla enterpolasyon: 11 × (8 − 5)/5 + 16 × (5 − 3)/5 = 6,6 + 6,4 = %13 → swap makası = 16 − 13 = **%3,00**. Swap makaslarını eklemeyi unutmak %4,40'ı, iki swap oranının ortalaması %2,50'yi, devlet verimlerinin ortalaması (%12) %4,00'ı, yalnız 3 yıllık oranı kullanmak %5,00'ı verir.",
      k: "1009 resmi not s. 195"
    },
    {
      s: "**Enflasyona dayalı tahviller (EDT)** için aşağıdakilerden hangisi **yanlıştır**?",
      c: ["Nakit akışları fiyat endeksindeki değişime uyarlanır", "Enflasyon koruması kupon, anapara ya da ikisi birden üzerinden sağlanabilir", "ABD'deki örneği TIPS, Birleşik Krallık'taki örneği Index-linked Gilts'tir", "Türkiye'deki TÜFE'ye dayalı devlet tahvillerinde hem anapara hem kupon güncellenir", "Hisselerle korelasyonları düşük, çeşitlendirme özellikleri yüksektir"],
      d: 4,
      a: "Tarihsel olarak EDT'lerin hisse senetleriyle korelasyonu geleneksel tahvillerden **daha yüksektir**; bu yüzden getiri potansiyelleri daha yüksek olsa da **çeşitlendirme özellikleri daha düşüktür**. Diğer ifadeler notlarla uyumludur.",
      k: "1009 resmi not s. 195-196"
    },
    {
      s: "Değişken faizli bir tahvilde (DFT) **iskonto marjı kotasyon marjından yüksekse** (DM > QM) tahvil fiyatı ve ihraççının kredi riski hakkında ne söylenir?",
      c: ["Tahvil iskontoludur; kredi riski artmıştır", "Tahvil primlidir; kredi riski azalmıştır", "Tahvil başa baştır; kredi riski sabittir", "Tahvil primlidir; kredi riski artmıştır", "Tahvil iskontoludur; kredi riski azalmıştır"],
      d: 0,
      a: "QM < DM → tahvil **iskontolu**, ihraççının kredi riski **artmış**. QM = DM → başa baş, risk sabit; QM > DM → primli, risk azalmış. Örnek 8.20'de QM = REF + %1,50, DM = REF + %2,00 olduğu için değer nominalin altında (995,37 TL) çıkar.",
      k: "1009 resmi not s. 197"
    },
    {
      s: "Değişken faizli tahvillerle (DFT) ilgili aşağıdaki ifadelerden hangisi notlarla **uyumludur**?",
      c: ["Kupon ödemeleri iskonto marjına göre belirlenir", "Kupon oranı ihraçta sabitlenir ve vade boyunca değişmez", "Fiyatlamada genellikle on yıllık devlet tahvili verimi referans faiz olarak alınır", "Kotasyon marjı nakit akışlarını bugüne indirgemekte kullanılır", "Kupon her dönem başında sıfırlanır; akışlar iskonto marjıyla indirgenir"],
      d: 4,
      a: "DFT'lerde kupon, ihraçta belirlenen **kotasyon marjıyla** (referans + QM) hesaplanır ve **her dönemin başında sıfırlanır**; nakit akışları **iskonto marjıyla** (referans + DM) bugüne indirgenir. Referans olarak LIBOR, EURIBOR, TLREF gibi **üç aylık** faizler kullanılır.",
      k: "1009 resmi not s. 196-197"
    },
    {
      s: "Türkiye'de hazinenin çıkardığı 1.000 TL nominal değerli, **182 gün** vadeli, **%20** iskonto oranlı hazine bonosunun değeri notlardaki yönteme göre yaklaşık kaç TL'dir?",
      c: ["900,27", "909,32", "913,10", "1.000,00", "1.099,73"],
      d: 1,
      a: "Türkiye'de hazine bonoları **basit faizle** değerlenir: P₀ = 1.000 / (1 + 0,20 × 182/365) = 1.000 / 1,0997 ≈ **909,32 TL**. 913,10 bileşik formül (1,20^(182/365)) sonucudur; 900,27 nominalden r × n/365 kadar indirim yapmaktan, 1.099,73 iskonto yerine faiz eklemekten gelir.",
      k: "1009 resmi not s. 198"
    }
  ]
});
