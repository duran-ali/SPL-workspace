SPL.gun("1009", 25, {
  okuma: `
## Bugünün haritası
Temel analiz bölümünün son konusu: **piyasa çarpanları yaklaşımı**. Çarpanların teorik temeli ve iki kullanım yaklaşımı, avantaj ve dezavantajlar; **F/K**, **FKB**, **Shiller CAPE**, **PD/DD** ve **firma değeri çarpanları** (FD/FAVÖK, FD/FSNA, FD/FVÖK, satış ve sektöre özel çarpanlar). Son olarak üç şirketlik karşılaştırmalı örnek.

1. Çarpan fiyatlamasının temelleri
2. Avantajlar ve dezavantajlar
3. F/K oranı ve gerekçelendirilmiş F/K
4. FKB ve Shiller CAPE
5. PD/DD
6. Firma değeri çarpanları
7. Örnekler

---

## 1. Temeller
- İNA mutlak içsel değer hesaplar ama çok varsayım içerir; çarpanlar **daha basit, sezgisel ve piyasa odaklı** bir bakış sunar. Temel ilke: **tek fiyat yasası**: tüm özellikleri (risk, büyüme, nakit akışı) aynı iki varlık etkin piyasada aynı fiyattan işlem görmelidir.
- Örnek: F/K = 20 → yatırımcı her 1 TL kazanç için 20 TL ödemeye razı.

| Grup | Pay | Payda | Not |
|---|---|---|---|
| **Fiyat çarpanları** | Hisse fiyatı | Hisse başına kazanç, defter değeri vb. | Yalnızca **özkaynak yatırımcısının** bakışı |
| **Firma değeri çarpanları** | Firma değeri (borç + özkaynak) | FAVÖK, satışlar vb. | **Sermaye yapısından bağımsız**; farklı borçluluktaki şirketleri karşılaştırmada ve satın almalarda kullanışlı |

> [!ezber] **İki yaklaşım**
> **Karşılaştırılabilir varlıklar yöntemi** (en yaygın): emsal grubu belirlenir → çarpanların ortalaması/medyanı alınır → hedef şirkete uygulanır. Ör. F/K 12, sektör 18 → göreceli **ucuz**. **En büyük kısıtı:** piyasanın genelde doğru fiyatlandığını varsayar; tüm sektör aşırı değerliyse aşırı değerli bir hisse "ucuz" görünebilir.
> **Tahmin edilen temellere dayalı yöntem:** çarpanın olması gereken değeri büyüme, risk, kârlılık gibi temellerden (genellikle bir İNA/Gordon modeliyle) türetilir: **temellendirilmiş (gerekçelendirilmiş) çarpan**. Piyasa çarpanı bundan düşükse ucuz, yüksekse pahalı.

## 2. Avantajlar ve dezavantajlar
| Avantajlar | Dezavantajlar |
|---|---|
| **Basitlik**, anlaşılırlık | **Yanıltıcı basitlik** (muhasebe farkları, risk göz ardı) |
| **Piyasa odaklılık** | **Görecelilik**: mutlak değer vermez; piyasa aşırı değerliyse en "ucuz" hisse bile pahalı olabilir |
| **Veri erişimi** kolay | **Emsal bulma güçlüğü** |
| **Esneklik** (zarar eden teknoloji şirketine F/S, sermaye yoğun sanayiye FD/FAVÖK) | **Muhasebe politikalarına duyarlılık** |

## 3. F/K oranı
- **F/K = hisse fiyatı / hisse başına kazanç = piyasa değeri / yıllık net kâr.** F/K = 8 → her 1 TL kazanca 8 TL; sezgisel olarak yatırımın mevcut kazançla **kaç yılda geri döneceği**.
- **Tarihi F/K (trailing):** son dört çeyreğin gerçekleşmiş kârı; gerçektir ama geçmişi yansıtır. **Prospektif F/K (forward):** gelecek dört çeyreğin tahmini kârı; teorik olarak **daha anlamlı**, ama belirsizdir.
- Yüksek büyüme beklentisi daha yüksek F/K'yı, yüksek gerekli getiri daha düşük F/K'yı haklı çıkarabilir; tek dönemlik geçici kalemler F/K'yı saptırabilir. F/K; şirketin tarihsel ortalaması, emsaller ve piyasa (ör. BIST 100) ile karşılaştırılmalıdır.
- **Faiz düşünce** hisseler cazipleşir, F/K oranları **yükselir**; yüksek faiz F/K'yı baskılar.

> [!ezber] **Gerekçelendirilmiş F/K = temettü ödeme oranı / (özsermaye maliyeti − büyüme oranı)** (Gordon modelinden)
> **Örnek 6.14:** A (30 TL, HBK 5, büyüme %3) F/K 6; B (40 TL, HBK 5, büyüme %8) F/K 8. Ödeme oranı %40, özsermaye maliyeti %13: A'nın gerekçelendirilmiş F/K'sı 0,40 / 0,10 = **4** → mevcut 6 ile **pahalı olabilir**; B'ninki 0,40 / 0,05 = **8** → mevcut F/K'ya eşit.

> [!ezber] **F/K'nın yanıltıcı olduğu durumlar**
> - **Zarar eden şirketler:** negatif kazançta F/K anlamsız (başlangıç aşamasındaki teknoloji/biyoteknoloji).
> - **Döngüsel sektörler** (otomotiv, demir-çelik): tepe noktada kazanç yüksek → F/K yanıltıcı **düşük**; dipte kazanç düşük → F/K çok **yüksek**. Buna **Molodovsky etkisi** denir; **normalleştirilmiş** kazanç kullanılmalıdır.
> - **Yüksek amortismanlı** şirketler: net kâr nakit yaratmayı yansıtmayabilir → FD/FAVÖK daha uygun.

## 4. FKB ve Shiller CAPE
> [!ezber] **FKB = F/K / beklenen yıllık kazanç büyümesi (%)**: F/K'nın büyümeyi hesaba katmaması eleştirisine cevap.
> FKB < 1 → büyümeye göre **ucuz**; FKB = 1 → **adil**; FKB > 1 → büyümeye göre **pahalı**.
> Ör. F/K 30, büyüme %40 → FKB = 0,75: yüksek F/K yüksek büyümeyle desteklenmiştir.

> [!ezber] **Shiller CAPE (döngüsel olarak düzeltilmiş F/K):** cari fiyat / **son 10 yılın enflasyondan arındırılmış (reel) ortalama HBK'sı**.
> Tek yıllık kâr döngüde dalgalandığından F/K resesyonda "gereğinden pahalı", aşırı genişlemede "gereğinden ucuz" görünebilir; CAPE kârı **normalleştirir**.
> **Kısa vadeli al-sat sinyali için değildir.** Yüksek CAPE, sonraki uzun ufuklarda (7–10 yıl) beklenen **reel getirilerin düşük** kalma eğilimine işaret eder; ilişki deterministik değildir. En doğru kullanım: **stratejik varlık dağılımı** ve uzun vadeli getiri varsayımları, "değerleme rejimi" tartışması.

## 5. PD/DD
- **PD/DD = piyasa değeri / defter değeri (özkaynak).** Bilanço tabanlı; varlık değeri kazançtan daha istikrarlı veya kazancı dalgalı şirketler için güçlü bir araç. Varlıklar bilançoda maliyetten amortisman düşülerek gösterildiği için defter değeri gerçek net varlık değerini tam yansıtmayabilir.

| PD/DD | Yorum |
|---|---|
| **= 1** | Piyasa tam defter değeri kadar değer biçiyor |
| **< 1** | Varlıklar etkin kullanılamıyor, zarar bekleniyor veya varlıklar kayıtlı değerden az ediyor; ama **gözden kaçmış ucuzluk** da olabilir |
| **> 1** | Piyasa defter değerinin üzerinde değer yaratma potansiyeline inanıyor (marka, patent, müşteri tabanı, büyüme) |

## 6. Firma değeri çarpanları
**FD/FAVÖK:** firma değeri / faiz, vergi ve amortisman öncesi kâr. FAVÖK faiz (finansman politikası), vergi (mevzuat) ve amortismanı (nakit dışı) dışarıda bıraktığı için net kârdan **daha istikrarlıdır**.

> [!ezber] FD/FAVÖK'ün F/K'ya üstünlükleri: (1) **sermaye yapısı etkisi**: payda faiz içermez, pay net borcu içerir; (2) **uluslararası karşılaştırmada** vergi ve amortisman farklarından etkilenmez; (3) **amortisman etkisini** eler (sanayi, telekom); (4) net kâr negatifken FAVÖK pozitif olabilir.
> **Ama:** FAVÖK büyüyen şirketlerde **ΔNİS'i dikkate almadığı** için nakit yaratmayı olduğundan iyi gösterebilir. **FD/FSNA** sermaye yatırımı ve ΔNİS'i içerdiği için **teoriye en uygun** oranlardandır; **sermaye yoğun** işlerde (enerji, altyapı, telekom, ağır sanayi, lojistik) ve **işletme sermayesi büyüyen** şirketlerde öne çıkar (FD/FAVÖK burada firmayı olduğundan ucuz gösterebilir).

- **FD/FVÖK:** amortismanı içerir; **daha muhafazakâr**, varlık kullanım maliyetini dikkate alır.
- **Satış çarpanı:** kârlılık yerine **ölçek** üzerinden kıyas; kazancı negatif ya da çok değişken şirketlerde F/K'ya alternatif.
- **Sektöre özel:** **FD/Abone** (telekom, dijital platform), **FD/Rezerv** (petrol-gaz, madencilik; rezerv kalitesi ve maliyetle birlikte yorumlanır).

## 7. Örnekler
> [!bilgi] **Örnek 6.15:** X (PD 500, net borç 400, FAVÖK 150, net kâr 40) ve Y (PD 500, net borç 50, FAVÖK 100, net kâr 70). F/K: X **12,5**, Y **7,1** → Y çok ucuz görünür. FD/FAVÖK: X 900/150 = **6,0**, Y 550/100 = **5,5** → fark küçüktür; X'in yüksek borcu net kârını baskılayıp F/K'sını yanıltıcı biçimde yükseltmiştir.

> [!bilgi] **Örnek 6.16 (otomotiv yan sanayi):**
> | | A (olgun) | B (büyüme) | C (zor durumda) |
> |---|---|---|---|
> | F/K | 8,0 | 25,0 | 20,0 |
> | PD/DD | 1,2 | 5,0 | 0,8 |
> | FD/FAVÖK | 5,0 | 11,2 | 9,0 |
> | FKB | 1,14 (büyüme %7) | 0,83 (büyüme %30) | 10,0 (büyüme %2) |
> | ROE | %15 | %20 | %4 |
> A: F/K ve FD/FAVÖK'e göre en ucuz, değer yatırımcısı için klasik hedef. B: yüksek çarpanlar yüksek büyümeyle gerekçelendirilmiş, FKB'ye göre en ucuz. C: PD/DD < 1 cazip görünse de düşük ROE, cılız büyüme ve astronomik FKB **tehlike sinyali**.
`,
  sorular: [
    {
      s: "**Firma değeri çarpanlarının** fiyat çarpanlarına göre farklı borçluluk düzeyindeki şirketleri karşılaştırmada daha kullanışlı olmasının nedeni nedir?",
      c: ["Yalnızca özkaynak yatırımcısının bakış açısını yansıtmaları", "Sermaye yapısından bağımsız bir bakış sunmaları", "Hisse başına değerlerle hesaplanmaları", "Net kârı payda olarak kullanmaları", "Defter değerine dayanmaları"],
      d: 1,
      a: "Firma değeri çarpanları borç ve özkaynak dahil tüm sermayenin değerini tüm sermaye sağlayıcılarına ait bir ölçüye (FAVÖK, satışlar) oranlar; **sermaye yapısından bağımsız** oldukları için farklı borçluluktaki şirketleri karşılaştırmada ve satın almalarda kullanışlıdır. Fiyat çarpanları yalnızca özkaynak yatırımcısının bakışını yansıtır.",
      k: "1009 resmi not s. 134"
    },
    {
      s: "Notlara göre **karşılaştırılabilir varlıklar (emsal) yönteminin** en büyük kısıtı hangisidir?",
      c: ["Kamuya açık verilerle hesaplanamaması", "Teorik modellere çok fazla varsayım gerektirmesi", "Tek bir şirketin verisiyle uygulanabilmesi", "Sektör aşırı değerliyse pahalı hisseyi ucuz gösterebilmesi", "Zarar eden şirketlere uygulanamaması"],
      d: 3,
      a: "Yöntem piyasanın genel olarak **doğru fiyatlandığını** varsayar. Tüm sektörde aşırı fiyatlama varsa, aşırı değerli bir hisse diğer aşırı değerli hisselerle karşılaştırılarak **\"ucuz\"** görünebilir; bu yöntemin en büyük kısıtıdır.",
      k: "1009 resmi not s. 134"
    },
    {
      s: "Bir şirketin temettü ödeme oranı **%40**, özsermaye maliyeti **%12**, beklenen büyüme oranı **%4**'tür. Gordon modeline dayalı **gerekçelendirilmiş F/K** kaçtır?",
      c: ["5,00", "7,50", "3,33", "12,50", "2,50"],
      d: 0,
      a: "Gerekçelendirilmiş F/K = ödeme oranı / (kÖS − g) = 0,40 / (0,12 − 0,04) = **5,0**. Dağıtılmayan oranı (0,60) kullanmak 7,50; büyümeyi düşmemek 3,33; ödeme oranını unutmak 12,50; g'yi eklemek 2,50 verir. Piyasa F/K'sı 5'ten yüksekse hisse pahalı olabilir.",
      k: "1009 resmi not s. 136-137"
    },
    {
      s: "Otomotiv ve demir-çelik gibi döngüsel sektörlerde ekonominin **tepe noktasında** F/K oranının yanıltıcı biçimde **düşük**, dip noktasında çok **yüksek** görünmesine ne ad verilir?",
      c: ["Tek fiyat yasası", "Molodovsky etkisi", "Getiri makası", "Kaldıraç yanılgısı", "Değer primi"],
      d: 1,
      a: "Döngüsel sektörlerde kazançlar tepe noktada çok yüksek, dipte düşük olduğundan F/K yanıltıcı olur; bu **Molodovsky etkisi** olarak bilinir. Bu şirketler için **normalleştirilmiş** veya döngüye göre düzeltilmiş kazanç kullanılmalıdır.",
      k: "1009 resmi not s. 137"
    },
    {
      s: "**Shiller CAPE** oranı için hangisi doğrudur?",
      c: ["Son 12 ayın nominal kârını kullanır; kısa vadeli al-sat sinyali üretir", "Gelecek 10 yılın tahmini kârını kullanır", "F/K'yı beklenen büyüme oranına böler", "Firma değerini 10 yıllık ortalama FAVÖK'e böler", "Son 10 yılın reel ortalama kârını kullanır; uzun vadeli çerçeve sunar"],
      d: 4,
      a: "CAPE, cari fiyatı **son 10 yılın enflasyondan arındırılmış ortalama HBK'sına** böler. **Kısa vadeli al-sat sinyali için tasarlanmamıştır**; piyasa değerlemesini tarihsel bağlama oturtmak ve uzun vadeli beklenen getiriler (stratejik varlık dağılımı) için kullanılır. F/K'yı büyümeye bölmek FKB'dir.",
      k: "1009 resmi not s. 137-138"
    },
    {
      s: "F/K oranı **24** olan bir şirketin beklenen yıllık kazanç büyümesi **%30**'dur. FKB oranı ve yorumu nedir?",
      c: ["0,80; büyümeye göre ucuz olabilir", "1,25; büyümeye göre pahalı", "7,20; büyümeye göre çok pahalı", "0,08; büyümeye göre çok ucuz", "0,24; adil fiyatlı"],
      d: 0,
      a: "FKB = F/K / büyüme (%) = 24 / 30 = **0,80**. FKB < 1 olduğu için hisse **büyüme potansiyeline göre ucuz** olabilir. Oranı ters almak 1,25; çarpmak 7,20 verir.",
      k: "1009 resmi not s. 137"
    },
    {
      s: "Bir şirketin piyasa değeri **600**, net borcu **300**, FAVÖK'ü **150**, net kârı **50** milyon TL'dir. FD/FAVÖK oranı kaçtır?",
      c: ["4,0", "2,0", "18,0", "12,0", "6,0"],
      d: 4,
      a: "Firma değeri = 600 + 300 = 900 milyon TL; FD/FAVÖK = 900 / 150 = **6,0**. Yalnızca piyasa değerini kullanmak 4,0; firma değerini net kâra bölmek 18,0 verir; 12,0 ise F/K'dır (600/50).",
      k: "1009 resmi not s. 139-141"
    },
    {
      s: "Notlara göre **sermaye yoğun** ya da **işletme sermayesi hızla büyüyen** şirketlerde FD/FAVÖK yerine neden **FD/FSNA** daha uygun olabilir?",
      c: ["FSNA amortismanı nakit çıkışı olarak düşer", "FSNA net kârdan daha istikrarlıdır", "FSNA yatırımları ve ΔNİS'i içerir; FAVÖK içermez", "FSNA faiz giderlerini de kapsar", "FSNA sektöre özel bir çarpan olduğu için"],
      d: 2,
      a: "FAVÖK gelir tablosu temellidir ve **ΔNİS'i** (ve yatırım harcamalarını) dikkate almadığı için nakit yaratmayı olduğundan iyi gösterebilir; sermaye yatırımı yüksekse FD/FAVÖK firmayı **olduğundan ucuz** gösterir. FD/FSNA **sermaye yatırımı ve işletme sermayesi ihtiyacını** içerdiği için teoriye en uygun oranlardandır.",
      k: "1009 resmi not s. 140"
    }
  ]
});
