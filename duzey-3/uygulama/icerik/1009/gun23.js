SPL.gun("1009", 23, {
  okuma: `
## Bugünün haritası
**Serbest nakit akımı (SNA) ile değerleme:** SNA'nın temettü modellerine göre neden öne çıktığı, **Firmaya Serbest Nakit Akımı (FSNA)** ve bileşenleri, **net işletme sermayesi (NİS)** değişimi ve **Özsermayeye Serbest Nakit Akımı (ÖSNA)**. Notlardaki ABC Üretim A.Ş. örneği adım adım izlenir.

1. Neden serbest nakit akımı?
2. FSNA ve ÖSNA tanımları
3. FSNA formülü ve bileşenleri
4. Net işletme sermayesi ve değişimi
5. ABC A.Ş.: FVÖK, ΔNİS ve FSNA
6. ÖSNA hesaplaması ve kaldıraç yanılgısı

---

## 1. Neden serbest nakit akımı?
TİM yatırımcının eline fiilen geçen nakde, SNA ise şirketin temettü olarak **dağıtabileceği** maksimum nakit kapasitesine odaklanır. Modern değerlemede SNA modelleri **açık ara ön plandadır**.

> [!ezber] İNA'nın temettü modellerinden ayrıştığı noktalar:
> 1. **Yönetim takdiri:** temettü politikası yönetimin inisiyatifindedir; nakit yaratma kapasitesini yansıtmayabilir (1990'lardan itibaren ABD'de **hisse geri alımları** temettülerin alternatifi oldu). SNA bu sübjektif kararlardan bağımsızdır.
> 2. **Büyüme şirketleri:** kazancını yeniden yatıran şirketler (Amazon, Google, Facebook yıllarca temettü ödemedi) için temettü modelleri yetersizdir.
> 3. **Kontrol perspektifi:** temettü politikasını değiştiremeyen **azınlık hissedarları** için TİM makul olabilir; **birleşme-satın alma** ve kontrolü ele geçiren yatırımcılar için **SNA esastır**.
> 4. **Sermaye yapısı değişimleri:** temettü modelleri kaldıraçtaki radikal değişimleri (ör. **LBO**, temettülerin durması) yakalayamaz; FSNA kaldıraçsız akımları iskonto ettiği için daha tutarlıdır.

## 2. FSNA ve ÖSNA
| | **FSNA** (Firmaya) | **ÖSNA** (Özsermayeye) |
|---|---|---|
| Kime ait? | **Tüm sermaye sağlayıcılarına** (borç verenler + hissedarlar) | **Yalnızca hissedarlara** |
| Borç ödemeleri | **Önce** (faiz ve anapara öncesi), **kaldıraçsız** | **Sonra** (faiz ve net anapara düşülmüş) |
| Sermaye yapısı | Finansman kararlarından **bağımsız** | Borç hareketlerini içermek zorunda |

Teorik olarak iki yaklaşım özsermaye için **aynı adil değeri** üretmelidir.

## 3. FSNA formülü
> [!ezber] **FSNA = FVÖK × (1 − vergi oranı) + amortisman ve itfa (nakit dışı kalemler) − net sermaye yatırımları (CAPEX) − ΔNİS**

- **Vergi sonrası FVÖK:** şirket tamamen özsermaye ile finanse ediliyormuş gibi ana faaliyetlerin vergi sonrası kârı. Satış hacmi ve fiyatı, SMM ve faaliyet gideri marjları ayrı ayrı projekte edilir.

> [!dikkat] Faizin sağladığı **vergi kalkanı FSNA'ya katılmaz**: bu fayda **AOSM** hesaplanırken borç maliyetini düşürerek zaten modele yansır; nakit akımına da eklemek **mükerrer sayım** olur.

- **Nakit dışı kalemler** (amortisman, itfa) FVÖK'ten düşülmüş ama kasadan çıkmamıştır; **geri eklenir**.
- **Net sermaye yatırımları:** idame + büyüme yatırımları; brüt alımlardan eski varlık satış hasılatı düşülür. Gelir tablosunda gider görünmez (aktifleştirilir) ama nakit çıkışıdır. Projeksiyonda **idame yatırımları amortismana yakınsar**, **büyüme yatırımları satış artışıyla uyumlu** kurgulanır.

## 4. Net işletme sermayesi
- Muhasebede işletme sermayesi = dönen varlıklar − kısa vadeli yükümlülükler. Değerlemede yalnızca **operasyonel** sermaye dikkate alınır; **nakit, nakit benzerleri ve kısa vadeli finansal borçlar dışarıda** tutulur:
  - NİS = (dönen varlıklar − nakit ve benzerleri) − (KV yükümlülükler − finansal borçlar)
  - Basitleştirilmiş: **NİS = ticari alacaklar + stoklar − ticari borçlar**

> [!ezber] Büyüyen şirketin artan satışı için daha fazla stok ve alacak gerekir: **ΔNİS > 0 nakit azaltıcıdır** ve FSNA'yı düşürür. Projeksiyonlar satış büyümesi, stok devir hızı, alacak ve borç süreleriyle paralel kurulur.
> İstisna: süpermarket zincirleri gibi güçlü pazar gücüne sahip şirketler peşin satıp tedarikçilere uzun vadede ödeyerek **negatif işletme sermayesiyle** çalışabilir; bu durumda büyüme geçici bir **nakit yaratıcıya (ΔNİS < 0)** dönüşebilir.

## 5. ABC Üretim A.Ş. örneği
> [!bilgi] **Örnek 6.6 (FVÖK projeksiyonu):** Hacim 90 → 100 milyon adet (%11,1 reel büyüme), fiyat 40 → 50 TL (%25). Satış 3.600 → **5.000** milyon TL. SMM oranı %73 → %70 (brüt marj %30); faaliyet giderleri satışların %10'u. FVÖK 612 → **1.000** milyon TL (marj %17 → %20); vergi %20 → vergi sonrası FVÖK **800** milyon TL.

> [!bilgi] **Örnek 6.7 (ΔNİS):**
> 0. yıl: alacak 360 (satışların %10'u) + stok 262,8 (SMM'nin %10'u) − ticari borç 184 (SMM'nin ~%7'si) = **438,8**
> 1. yıl: alacak 450 (%9) + stok 350 (%10) − borç 261,2 (~%7,5) = **538,8**
> **ΔNİS = +100 milyon TL**: tahsilat hızlanıp borç vadesi uzasa da büyüme ve fiyat artışı ilave işletme sermayesi yatırımı gerektirdi; FSNA'da **eksi** kalem.

> [!bilgi] **Örnek 6.8 (FSNA):** 1.000 × (1 − 0,20) = 800; + amortisman 200 = 1.000; − NSYAT 300 − ΔNİS 100 = **FSNA 600 milyon TL**.

## 6. ÖSNA
> [!ezber] **ÖSNA = FSNA − faiz gideri × (1 − vergi oranı) + net borçlanma**
> Net borçlanma = yeni alınan borçlar − geri ödenen anapara.
> ÖSNA, geleneksel temettü modellerinin **en güçlü alternatifidir**: hissedarlara zarar vermeden dağıtılabilecek maksimum nakit.

> [!bilgi] **Örnek 6.9:** Faiz (vergi öncesi) 286,51; net borçlanma 135,17 milyon TL (%30 hedef borçluluk). Vergi sonrası faiz = 286,51 × 0,80 = 229,21 → ÖSNA = 600 − 229,21 + 135,17 = **505,96 milyon TL**.

> [!dikkat] **Kaldıraç yanılgısı:** Net borçlanma kalemi, borcu artırarak ÖSNA'nın ve hisse değerinin sürekli yükseltilebileceği yanılgısını doğurabilir. Gerçekte artan borç **iflas riskini ve betayı** yükseltir; **özsermaye maliyeti** artar ve nakit akımındaki artışın değere etkisini **nötralize eder**. Yüksek borçlu şirketlerde ÖSNA daha volatildir, yavaşlamada hızla negatife düşebilir.

- Pratikte iki yaklaşımın farklı sonuç vermesinin başlıca nedeni, projeksiyon dönemindeki **sermaye yapısı değişimlerini** modellemenin zorluğudur. Sermaye yapısının dinamik olduğu durumlarda **FSNA pratikte kolaylık sağlar** ve daha güvenilirdir. Türkiye'de **halka arz fiyat tespit raporlarında** büyük ölçüde **FSNA** tercih edilir.
`,
  sorular: [
    {
      s: "Notlara göre hangi değerleme bakış açısında **Temettü İskonto Modeli** makul bir model olabilirken serbest nakit akımı esas alınmalıdır?",
      c: ["TİM satın alma işlemlerinde; SNA azınlık hissedarlarında", "TİM azınlık hissedarında; SNA kontrol sahibinde", "TİM büyüme şirketlerinde; SNA olgun şirketlerde", "TİM kaldıraçlı satın almada; SNA halka arzda", "TİM hisse geri alımı yapanlarda; SNA temettü ödeyenlerde"],
      d: 1,
      a: "Temettü politikasını değiştiremeyen **azınlık hissedarları** için TİM makul olabilir; **birleşme-satın alma** veya kontrolü ele geçiren stratejik yatırımcıların değerlemelerinde SNA esastır, çünkü kontrol sahibi nakit akımlarını yönetip temettü politikasını değiştirebilir.",
      k: "1009 resmi not s. 123"
    },
    {
      s: "**Firmaya Serbest Nakit Akımı (FSNA)** için hangisi doğrudur?",
      c: ["Faiz ve anapara ödemelerinden sonra yalnızca hissedarlara kalan nakittir", "Şirketin fiilen dağıttığı temettülerin toplamıdır", "Borç ödemelerinden önceki, tüm sermaye sağlayıcılarına ait nakittir", "Net borçlanma eklenerek bulunan kaldıraçlı nakit akımıdır", "Özsermaye maliyetiyle iskonto edilen nakit akımıdır"],
      d: 2,
      a: "FSNA, faaliyet giderleri, vergiler ve zorunlu yatırımlardan sonra **borç verenlere ve hissedarlara** dağıtılabilecek, **borç ödemelerinden önceki (kaldıraçsız)** nakit akımıdır. Borç servisinden sonra hissedarlara kalan nakit ÖSNA'dır.",
      k: "1009 resmi not s. 123"
    },
    {
      s: "FSNA hesaplanırken faiz giderinin sağladığı **vergi kalkanı** neden nakit akımına eklenmez?",
      c: ["Vergi kalkanı yalnızca ÖSNA'da geçerli olduğu için", "Faiz giderleri vergiden düşülemediği için", "Vergi kalkanı amortismanla birlikte geri eklendiği için", "Vergi kalkanı net işletme sermayesine dahil olduğu için", "Etkisi AOSM'de olduğundan mükerrer sayılır"],
      d: 4,
      a: "Faizin vergi kalkanı, iskonto oranı olan **AOSM** hesaplanırken borç maliyetini düşürerek modele zaten yansır; nakit akımına da eklemek **mükerrer sayım** hatasına yol açar.",
      k: "1009 resmi not s. 124"
    },
    {
      s: "Bir şirketin FVÖK'ü **500**, vergi oranı **%25**, amortismanı **80**, net sermaye yatırımı **150** ve net işletme sermayesi artışı **40** milyon TL'dir. FSNA kaç milyon TL'dir?",
      c: ["265", "345", "185", "390", "305"],
      d: 0,
      a: "FSNA = 500 × 0,75 + 80 − 150 − 40 = 375 + 80 − 190 = **265** milyon TL. ΔNİS'i eklemek 345; amortismanı geri eklememek 185; vergiyi unutmak 390; ΔNİS'i hiç düşmemek 305 verir.",
      k: "1009 resmi not s. 123, 126-127"
    },
    {
      s: "Bir şirketin ticari alacakları 200'den **240**'a, stokları 150'den **170**'e, ticari borçları 120'den **160** milyon TL'ye çıkmıştır. Net işletme sermayesi değişiminin (ΔNİS) FSNA'ya etkisi nedir?",
      c: ["20 milyon TL artırır", "100 milyon TL azaltır", "60 milyon TL azaltır", "20 milyon TL azaltır", "250 milyon TL azaltır"],
      d: 3,
      a: "NİS₀ = 200 + 150 − 120 = 230; NİS₁ = 240 + 170 − 160 = 250. **ΔNİS = +20** milyon TL; artan işletme sermayesi nakit bağlar ve FSNA'yı **20 milyon TL azaltır**. Ticari borçları eklemek 100, borçları yok saymak 60 verir; 250 NİS'in düzeyidir, değişimi değil.",
      k: "1009 resmi not s. 124-126"
    },
    {
      s: "Süpermarket zincirleri gibi güçlü pazar gücüne sahip ve **negatif işletme sermayesiyle** çalışan şirketlerde büyümenin nakit akımına etkisi notlara göre nasıldır?",
      c: ["Büyüme geçici bir nakit kaynağı olabilir (ΔNİS < 0)", "Büyüme her koşulda nakit tüketir ve FSNA'yı düşürür (ΔNİS > 0)", "İşletme sermayesi değişimi nakit akımını hiçbir şekilde etkilemez", "Negatif işletme sermayesi FSNA'yı her dönem sıfıra indirir", "Büyüme yalnızca sabit sermaye yatırımı ihtiyacını artırır"],
      d: 0,
      a: "Peşin satış yapıp tedarikçilere uzun vadede ödeyen şirketlerde büyüme, nakit tüketici değil **geçici bir nakit yaratıcı (ΔNİS < 0)** unsura dönüşebilir. Normalde ise büyüyen şirketin artan NİS ihtiyacı nakit azaltıcıdır.",
      k: "1009 resmi not s. 125"
    },
    {
      s: "FSNA **400**, faiz gideri (vergi öncesi) **100**, vergi oranı **%20** ve net borçlanma **50** milyon TL'dir. ÖSNA kaç milyon TL'dir?",
      c: ["350", "270", "320", "450", "370"],
      d: 4,
      a: "ÖSNA = FSNA − faiz × (1 − t) + net borçlanma = 400 − 80 + 50 = **370** milyon TL. Faizi vergi öncesi düşmek 350; net borçlanmayı çıkarmak 270; net borçlanmayı unutmak 320 verir.",
      k: "1009 resmi not s. 127-128"
    },
    {
      s: "Notlara göre borçlanmayı artırarak ÖSNA'yı yükseltmenin hisse değerini **sürekli artıramamasının** nedeni nedir?",
      c: ["Net borçlanma ÖSNA formülünde düşülen bir kalem olduğu için", "Borçlanma FSNA'yı da aynı tutarda artırdığı için", "Artan risk betayı ve özsermaye maliyetini yükselttiği için", "Faiz giderleri vergi kalkanı yaratmadığı için", "ÖSNA'nın AOSM ile iskonto edilmesi gerektiği için"],
      d: 2,
      a: "Borç artışı ÖSNA'yı yükseltse de eşzamanlı olarak **iflas riskini ve hisse betasını** artırır; iskontoda kullanılan **özsermaye maliyeti** yükselir ve nakit akımındaki artışın değere etkisi **nötralize** olur. ÖSNA özsermaye maliyetiyle iskonto edilir.",
      k: "1009 resmi not s. 127"
    }
  ]
});
