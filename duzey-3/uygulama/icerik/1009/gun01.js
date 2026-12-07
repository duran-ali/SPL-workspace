SPL.gun("1009", 1, {
  okuma: `
## Bugünün haritası
Finans matematiğinin temel taşı: **paranın zaman değeri** ve **faiz hesaplamaları**. Basit ve bileşik faizi, **efektif yıllık faiz oranını** ve **sürekli bileşik faizi** formülleri ve çözümlü örnekleriyle öğreniyoruz.

1. Yatırım ve paranın zaman değeri
2. Faiz ve faiz oranı
3. Basit faiz
4. Bileşik faiz
5. Efektif yıllık faiz oranı (EYO)
6. Sürekli bileşik faiz

---

## 1. Yatırım ve paranın zaman değeri
- Cari geliri cari giderinden fazla olan birimler **fon fazlasını tasarruf eder**; gelecekte daha fazla tüketebilmek için bugünkü tüketimi **ertelerler**.
- **Yatırım:** bugün sahip olunan parasal büyüklüğün kullanımından, gelecekte **daha fazlasını** elde etme beklentisiyle belli bir süre vazgeçmektir.
- Tüketimi ertelemenin **ödülü** veya bugün fazla tüketmenin **bedeli**: **paranın zaman değeri**.

> [!ezber] **Paranın saf zaman değeri:** fiyatlar genel düzeyinin **değişmediği** ve geleceğe ilişkin **belirsizliğin olmadığı** hipotetik ortamda bugünkü ve gelecekteki para arasındaki değişimin bedeli/ödülü.
> **Gerekli getiri oranı:** gerçek ortamda yatırımcının talep ettiği ödül; (1) fonlardan **vazgeçilen zamanı**, (2) paranın **satın alma gücündeki değişimi** ve (3) gelecekteki ödemelere ilişkin **belirsizliği** karşılar.

## 2. Faiz ve faiz oranı
- **Faiz:** borç verilen fonlar karşılığında talep edilen gelir; borç alan için katlanılan bedel. Borç veren **faiz geliri**, borç alan **faiz gideri** elde eder.
- **Faiz oranı:** yıllık faiz gelirinin (giderinin) borç verilen (alınan) tutara oranı.
- Paranın zaman değeri hesapları bu yüzden **faiz hesaplamaları** olarak da bilinir; ama paranın zaman değeri **yalnız faizle sınırlı değildir**.

> [!bilgi] **Örnek 1.1:** 100 milyar TL'lik krediye yıllık %60 faiz uygulanırsa yıl sonunda **60 milyar TL** faiz ödenir.

## 3. Basit faiz
**Basit faiz**, yatırım süresi boyunca **yalnız anapara** üzerinden hesaplanır; her dönemin faizi aynıdır (100 TL, %10 → her yıl 10 TL; 5 yıl sonunda 150 TL).

> [!ezber] **Basit faiz:** GDₜ = BD × [1 + (r × t)]
> BD: bugünkü değer, GDₜ: t dönem sonundaki değer, r: faiz oranı.

## 4. Bileşik faiz
**Bileşik faizde** her dönemin faizi anaparaya eklenir; dönem sonunda birikmiş tutar, bir sonraki dönemin faizini hesaplamada **anapara** olur (faizin faizi). 100 TL, %10 → 110; 121; 133,10; 146,41; **161,05**.

> [!ezber] **Bileşik faiz:** GDₜ = BD × (1 + r)ᵗ

> [!bilgi] **Örnek 1.2:** 10.000 TL, yıllık %8, 2 yıl.
> - Basit faiz: 10.000 × (1 + 0,08 × 2) = **11.600 TL**
> - Bileşik faiz: 10.000 × 1,08² = **11.664 TL**

- Fark **uzun vadede** belirginleşir: basit faiz **doğrusal**, bileşik faiz **hızlanan (üstel)** büyüme yaratır.
- 1.000 TL, %10, 50 yıl: 1.000 × 1,1⁵⁰ ≈ **117.390,9 TL**. Bunun 1.000 TL'si anapara, 50 × 100 = **5.000 TL'si basit faiz**, kalan **111.390,9 TL'si** faizin faizi, yani **bileşik faiz etkisidir**.

## 5. Efektif yıllık faiz oranı (EYO)
- Bankalar faizi çoğu zaman yıllık **basit (duyurulan, "quoted")** oran olarak açıklar ama faizi yıl içinde daha sık (çeyreklik, aylık, günlük) bileşikler. Her dönem için yıllık oranın **uygun payı** uygulanır.
- **Daha sık bileşikleme getiriyi artırır;** bu yüzden gerçekte kazanılan/ödenen **efektif oran, duyurulan orandan yüksektir**.
- Farklı yatırımları karşılaştırırken **daima efektif oranlara** dönüştürmek gerekir; yıllık basit oranlarla karşılaştırmak yanıltıcıdır.

> [!ezber] **EYO = (1 + r/m)ᵐ − 1**
> r: yıllık basit (nominal) oran, m: yıldaki bileşikleme dönemi sayısı. Dönemsel oran r/m'dir.

> [!bilgi] **%20, yarıyıl bileşik:** her 6 ayda %10. 1.000 × 1,10² = 1.210 TL → **EYO = %21** (yıllık %20 basit faizle 1.200 TL olurdu; 10 TL fark faizin faizidir).
> **%8, çeyreklik bileşik:** (1 + 0,08/4)⁴ = 1,0824 → **EYO = %8,24**.

## 6. Sürekli bileşik faiz
Bileşikleme dönem sayısının teorik bir üst sınırı yoktur (saatlik, dakikalık, saniyelik...). Dönem sayısı **sonsuza** (dönem süresi sıfıra) yaklaştırılırsa **sürekli bileşik faiz** elde edilir.

> [!ezber] **Sürekli bileşikte EYO = eʳ − 1** (e ≈ 2,71828).
> %10 sürekli bileşik → e⁰·¹⁰ − 1 = **%10,517**.
> Ters yön: EYO verildiğinde eşdeğer sürekli oran **r* = ln(1 + EYO)**. EYO %21 ise r* = ln(1,21) ≈ **%19,062**.

- Piyasada sürekli bileşik faizli ürün olmasa da **opsiyon fiyatlaması** gibi hesaplarda fonksiyonların **türevlerinin alınabilmesi** için faizler sürekli faiz olarak ifade edilir; yıllık efektif oran sürekli bileşik orana dönüştürülür.
`,
  sorular: [
    {
      s: "Fiyatlar genel düzeyinin değişmediği ve geleceğe ilişkin belirsizliğin olmadığı hipotetik bir ortamda, bugünkü para ile gelecekteki para arasındaki değişimin bedeline ne ad verilir?",
      c: ["Gerekli getiri oranı", "Paranın saf zaman değeri", "Risk primi", "Efektif yıllık faiz oranı", "Enflasyon primi"],
      d: 1,
      a: "Fiyatların değişmediği ve belirsizliğin olmadığı hipotetik ortamdaki bedel/ödül **paranın saf zaman değeridir**. Gerçek ortamda yatırımcının talep ettiği ödül ise **gerekli getiri oranıdır**.",
      k: "1009 resmi not s. 1"
    },
    {
      s: "Notlara göre **gerekli getiri oranı** aşağıdakilerden hangisini karşılamaz?",
      c: ["Fonlardan vazgeçilen zamanı", "Paranın satın alma gücündeki değişimi", "Gelecekteki ödemelere ilişkin belirsizliği", "Ödenen komisyonların iadesini", "Tüketimin ertelenmesinin karşılığını"],
      d: 3,
      a: "Gerekli getiri oranı, yatırımcının fonlarının kullanımından vazgeçmesi karşılığında talep ettiği ödüldür; (1) **vazgeçilen zamanı**, (2) **satın alma gücündeki değişimi** ve (3) **belirsizliği** karşılar. Komisyon iadesi bu unsurlar arasında sayılmaz.",
      k: "1009 resmi not s. 1"
    },
    {
      s: "25.000 TL yıllık %12 **basit faizle** 3 yıl değerlendirilirse 3. yıl sonunda ulaşılan tutar kaç TL olur?",
      c: ["33.000 TL", "35.123,20 TL", "34.000 TL", "28.000 TL", "36.000 TL"],
      d: 2,
      a: "Basit faizde faiz yalnız anapara üzerinden hesaplanır: GD₃ = 25.000 × (1 + 0,12 × 3) = 25.000 × 1,36 = **34.000 TL**. 35.123,20 TL bileşik faizle bulunan tutardır (25.000 × 1,12³).",
      k: "1009 resmi not s. 2"
    },
    {
      s: "10.000 TL yıllık %8 faizle 2 yıl değerlendiriliyor. **Bileşik faizle** ulaşılan tutar, basit faizle ulaşılan tutardan kaç TL fazladır?",
      c: ["64 TL", "160 TL", "0 TL", "80 TL", "1.664 TL"],
      d: 0,
      a: "Basit faiz: 10.000 × (1 + 0,08 × 2) = 11.600 TL. Bileşik faiz: 10.000 × 1,08² = 11.664 TL. Fark **64 TL**'dir; bu, birinci yıl faizinin (800 TL) ikinci yıl kazandığı faizdir (800 × 0,08).",
      k: "1009 resmi not s. 3-4"
    },
    {
      s: "Yıllık nominal %16 faiz **çeyreklik** bileşikleniyorsa efektif yıllık faiz oranı yaklaşık yüzde kaçtır?",
      c: ["%16,00", "%16,64", "%17,35", "%16,99", "%17,23"],
      d: 3,
      a: "EYO = (1 + r/m)ᵐ − 1 = (1 + 0,16/4)⁴ − 1 = 1,04⁴ − 1 ≈ **%16,99**. %16,64 yarıyıl bileşikleme (1,08² − 1), %17,35 aylık bileşikleme sonucudur.",
      k: "1009 resmi not s. 5"
    },
    {
      s: "Efektif yıllık faiz oranı için hangisi **doğrudur**?",
      c: ["Bileşikleme sıklığı arttıkça efektif oran duyurulan orandan düşük kalır", "Farklı yatırımlar yıllık basit oranlarıyla karşılaştırılmalıdır", "Yılda birden çok bileşikleme varsa duyurulan orandan yüksektir", "Efektif oran, yıl içindeki bileşikleme sayısından bağımsızdır", "Bankaların duyurduğu yıllık oran her zaman efektif orandır"],
      d: 2,
      a: "Daha sık bileşikleme faizin faizi nedeniyle getiriyi artırır; bu yüzden **efektif oran duyurulan (yıllık basit) orandan yüksektir**. Farklı yatırımları karşılaştırmak için daima **efektif oranlara** dönüştürmek gerekir.",
      k: "1009 resmi not s. 4"
    },
    {
      s: "Yıllık **%10 sürekli bileşik** faiz oranının efektif yıllık karşılığı yaklaşık kaçtır?",
      c: ["%10,000", "%10,517", "%10,250", "%10,381", "%11,052"],
      d: 1,
      a: "Sürekli bileşikte EYO = eʳ − 1 = e⁰·¹⁰ − 1 = 1,10517 − 1 ≈ **%10,517**. %10,25 yarıyıl, %10,381 çeyreklik bileşikleme sonucudur.",
      k: "1009 resmi not s. 5"
    },
    {
      s: "Efektif yıllık getirisi **%21** olan bir mevduatın **eşdeğer sürekli bileşik** faiz oranı yaklaşık kaçtır?",
      c: ["%21,000", "%23,368", "%20,000", "%19,062", "%10,000"],
      d: 3,
      a: "eʳ* − 1 = 0,21 → r* = ln(1,21) ≈ **%19,062**. Yani %19,062 sürekli bileşik oran, yarıyıl bileşikli %20 nominal oranla aynı yıllık efektif getiriyi (%21) sağlar.",
      k: "1009 resmi not s. 5"
    }
  ]
});
