SPL.gun("1009", 29, {
  okuma: `
## Bugünün haritası
Faizin üç yüzü: **spot (sıfır) faiz**, **başa baş (par) faiz** ve **vadeli (forward) faiz**. Sonra bunlarla tahvili **arbitrajsız** fiyatlamak, piyasa fiyatından **iskonto faktörü türetmek (bootstrapping)** ve vadeli faizlerle değerleme.

1. Spot faiz ve iskonto faktörü
2. Başa baş faiz
3. Vadeli faiz
4. Üç eğrinin sıralaması
5. Arbitrajsız fiyatlama
6. Bootstrapping ve vadeli faizle değerleme

---

## 1. Spot faiz ve iskonto faktörü
- **Spot faiz (z):** bugün yatırılan tutarın vade sonunda ulaştığı değeri veren faiz. 100 TL 5 yılda 150 TL oluyorsa:
  - kesikli: 100 × (1 + z)⁵ = 150 → z ≈ **%8,45** (notlarda %8,44 yazılmış; iskonto faktörü 1/1,0844⁵ ≈ 0,6668)
  - sürekli: 100 × e^(5z) = 150 → z = ln(1,5) / 5 ≈ **%8,11**
- Spot faiz için **kupon ödemesi olmayan** hazine tahvillerinin faizleri kullanılır; bu yüzden **sıfır faizler (zero rates)** de denir. Farklı vadelerdeki sıfır faizlerin eğrisi **spot eğrisidir** ve faizin **vade yapısını** gösterir.
- Spot faizler **temerrüt riski taşımadığı**, **kupon etkisi içermediği** ve vadeye göre farklılaşabildiği için tahvil gibi varlıkların değerlemesinde ve arbitraj olup olmadığını görmekte kullanılır.

> [!ezber] **İskonto faktörü (DF)**
> DF = 1 / (1 + z)ⁿ (kesikli) veya DF = e^(−zn) (sürekli); gelecekteki değer × DF = bugünkü değer.
> Vade ve faiz **arttıkça** iskonto faktörü **azalır**.

Notlardaki örnek spot eğrisi (kesikli):

| Vade | Spot faiz | İskonto faktörü |
|---|---|---|
| 1 | %15,00 | 0,8696 |
| 2 | %15,50 | 0,7496 |
| 3 | %16,00 | 0,6407 |
| 4 | %16,50 | 0,5429 |
| 5 | %17,00 | 0,4561 |

## 2. Başa baş faiz
- **Başa baş eğrisi (par curve):** kupon ödeyen devlet tahvilinin **nominal değerden (100) işlem görmesini** sağlayan faizler; başka deyişle **kupon oranının başa baş faize eşit olduğu** eğri.
- Spot faizlerden **tekrarlama** yöntemiyle bulunur: pₙ × (DF₁ + … + DFₙ) + 100 × DFₙ = 100.
- Yukarıdaki tablo için başa baş faizler: **%15,00 / %15,46 / %15,90 / %16,31 / %16,69**. Spot eğrisi pozitif eğimli olduğu için her vadede başa baş faiz **spot faizden düşüktür**.
- **Örnek 8.5 (s. 166-167):** yarı yıllık spot faizlerle 2. yılın iskonto faktörü 1 / (1 + 0,11/2)⁴ = **0,8072**, 2 yıllık başa baş faiz ≈ **%10,96**. Aynı sayfadaki kısa örnek: 2 yıllık başa baş %12 ve 1 yıllık spot %18 ise 12/1,18 + 112/(1 + z₂)² = 100 → z₂ ≈ **%11,66**.

> [!dikkat] 3 yıllık başa baş faiz: 15,90 mı 15,69 mu?
> s. 166'daki hesap satırı ve s. 169'daki birleşik tablo **%15,69** yazıyor; s. 166'daki başa baş tablosu **%15,90** veriyor. Aynı denklemi çözünce p₃ × (0,8696 + 0,7496 + 0,6407) = 100 − 64,07 → p₃ ≈ **%15,90** çıkıyor; 15,69 büyük olasılıkla rakam kaymasıdır. Bu değer sınavda sorulursa iki rakama da dikkat edin.

## 3. Vadeli faiz
- **Vadeli faiz (forward rate):** gelecekte başlayacak bir dönem için **bugünden belirlenen** faiz; spot faizlerin **gelecekteki beklenen değeri**.
- Kullanım alanları: gelecekteki faizi **tahmin**, faize dayalı araçların **fiyatlaması**, **getiri eğrisi** analizi, **risk yönetimi**.

> [!ezber] **Vadeli faiz formülü** (A: başlangıç vadesi, B: bitiş vadesi)
> (1 + F_A,B−A)^(B−A) = (1 + z_B)^B / (1 + z_A)^A
> Örnek: F₁,₁ = 1,155² / 1,15 − 1 ≈ **%16**: 1 yıl sonra başlayacak 1 yıllık ödeme için %16 istenir.

- Tablodan vadeli faizler: **%15 / %16 / %17 / %18 / %19** (F₀,₁ … F₄,₁). Örneğin %17, 2. yıl sonundan 3. yıl sonuna kadar geçerli orandır.
- Tersine, **spot faiz vadeli faizlerin geometrik ortalamasıdır**: zₙ = [(1 + F₀,₁) × … ] ^(1/n) − 1. Örnek: √(1,15 × 1,16) − 1 ≈ **%15,50**.
- Vadeli faizin iskonto faktörü 1 / (1 + F): F₁,₁ = %16 için **0,8621**; yani 2. yıl sonundaki 100 TL'nin **1. yıl sonundaki** değeri 86,21 TL.
- **Örnek 8.6 (s. 169):** yarı yıllık spot faizler %20 / %18 / %15 / %12 iken F₁,₁ ≈ **%6,16**. Spot faizler vadeyle **düştüğü** için eğri **negatif eğimlidir**; gelecekte spot faizlerin **düşmesi** beklenir ve vadeli faizler spot faizlerin **altında** oluşur.

> [!dikkat] Örnek 8.6'nın 2. şıkkı
> F₀,₅;₀,₅ için notlar %6,76 ve iskonto faktörü 0,9366 veriyor, ama hesaba tablodaki %20 yerine 0,10 girilmiş görünüyor. Tablodaki faizlerle (1,09² / 1,10 − 1) × 2 ≈ **%16,02** çıkıyor. Bu şık tutarsız; sorularda kullanılmadı.

## 4. Üç eğrinin sıralaması
> [!ezber] **Pozitif eğimli (yükselen) spot eğrisinde**
> **vadeli faiz > spot faiz > başa baş faiz**: vadeli faizler en üstte, başa baş faizler en altta; faizlerin **artması** beklenir.
> Spot faizler vadeyle **azalsaydı** sıra tersine döner: başa baş en yüksek, vadeli en düşük olur ve **düşüş** beklenirdi.

## 5. Arbitrajsız fiyatlama
- **Arbitraj:** aynı özellikteki varlıkların farklı fiyatlardan işlem görmesinden doğan **risksiz kazanç**. **Arbitrajsız fiyatlama ilkesi:** aynı varlık tüm piyasalarda aynı fiyattan işlem görmeli; **tek fiyat kanununa (law of one price)** dayanır: aynı nakit akışlı iki ürün aynı fiyatta olmalı.
- Kanun bozulunca ucuz olanda alış, pahalı olanda satış baskısı oluşur ve fiyatlar **adil değere (fair value)** yakınsar.
- İlke **risk nötr fiyatlamaya** dayanır: varlıklar **risksiz faizlerle** fiyatlanır. Temerrüt riski içermedikleri için tahvilin adil değerinde **spot faizler** kullanılır: **her nakit akışı kendi vadesinin spot faiziyle** iskonto edilir.

> [!bilgi] Notlardaki örnek (s. 170-171)
> Spot faizler %12 / %15 / %18; 3 yıllık, %10 kuponlu, 100 TL nominal tahvil:
> P = 10/1,12 + 10/1,15² + 110/1,18³ = 8,93 + 7,56 + 66,95 ≈ **83,44 TL**; bu fiyattan vadeye kadar verim ≈ **%17,56**.
> Tahvil piyasada **85 TL** ise **pahalıdır**: tahvilde **kısa (satış)**, aynı nakit akışını veren **sentetik portföyde uzun (alış)** pozisyon açılır. Sentetik portföy, 100 TL nominalli 1, 2 ve 3 yıllık kuponsuz tahvillerden sırasıyla **0,1 / 0,1 / 1,1** adet (10, 10, 110 TL'lik akışlar için) alınarak kurulur. Risksiz kazanç 85 − 83,44 = **1,56 TL**.

- **Örnek 8.7 (s. 171-172):** yarı yıllık spot %20 / %22; 1 yıllık, %25 kuponlu (6 ayda 12,5) tahvil: 12,5/1,10 + 112,5/1,11² ≈ **102,67 TL**; vadeye kadar verim ≈ **%21,88**. Piyasada 100 TL'ye satılıyorsa **ucuzdur**: tahvilde **alış**, sentetik pozisyonda **satış**; kazanç **2,67 TL**.

## 6. Bootstrapping ve vadeli faizle değerleme
- **Bootstrapping:** piyasadaki kuponlu tahvillerin fiyatlarından iskonto faktörlerini **adım adım** çıkarmak; önce kısa vadenin DF'si, sonra onu kullanarak bir sonraki.
- **Örnek 8.8 (s. 172):** 0,5 yıllık %10 kuponlu tahvil 96,25 TL → 105 × D₁ = 96,25 → D₁ ≈ 0,9167. 1 yıllık %8 kuponlu tahvil 94,50 TL → 4 × D₁ + 104 × D₂ = 94,50 → D₂ ≈ 0,8734. Bu faktörlerle 1 yıllık, %12 kuponlu (6 ayda 6 TL) tahvilin fiyatı 6 × D₁ + 106 × D₂ olur.

> [!dikkat] Örnek 8.8'deki yuvarlama
> Notlar faktörleri 0,92 ve 0,87'ye yuvarlayıp fiyatı **97,74 TL** buluyor. Yuvarlamadan (0,9167 ve 0,8734) aynı hesap ≈ **98,08 TL** verir. Yöntemi öğrenin; nihai rakam yuvarlamaya bağlı olduğu için sorulmadı.

- **Vadeli faizlerle değerleme:** vadeli faizler spot faizlerin beklenen değeri olduğundan değerlemede de kullanılabilir; her nakit akışı o tarihe kadarki vadeli faizlerin **çarpımıyla** iskonto edilir. Vadeli faizler %20 / %22,5 / %23 iken %9 kuponlu 3 yıllık tahvil: 9/1,20 + 9/(1,20 × 1,225) + 109/(1,20 × 1,225 × 1,23) ≈ **73,91**.
`,
  sorular: [
    {
      s: "Bugün yatırılan 100 TL'nin **6 yıl** sonra 200 TL'ye ulaştığı bir yatırımda spot faiz oranı **kesikli** ve **sürekli** bileşik faiz esasına göre yaklaşık kaçtır?",
      c: ["Kesikli %12,25; sürekli %11,55", "Kesikli %11,55; sürekli %12,25", "Kesikli %16,67; sürekli %12,25", "Kesikli %12,25; sürekli %16,67", "Kesikli %16,67; sürekli %11,55"],
      d: 0,
      a: "Kesikli: 100 × (1 + z)⁶ = 200 → z = 2^(1/6) − 1 ≈ **%12,25**. Sürekli: 100 × e^(6z) = 200 → z = ln 2 / 6 ≈ **%11,55**. Sürekli bileşik faiz her zaman kesikliden düşük çıkar. %16,67 ise 100/6 ile yapılan basit faiz hatasıdır.",
      k: "1009 resmi not s. 165"
    },
    {
      s: "Spot faizlerin vade uzadıkça **yükseldiği** (pozitif eğimli spot eğrisi) bir piyasada aynı vadedeki spot, başa baş ve vadeli faizlerin sıralaması nasıldır?",
      c: ["Spot > vadeli > başa baş", "Vadeli > spot > başa baş", "Başa baş > spot > vadeli", "Vadeli > başa baş > spot", "Spot > başa baş > vadeli"],
      d: 1,
      a: "Pozitif eğimli eğride **vadeli faizler en üstte**, **başa baş faizler en altta** oluşur; spot faiz ikisinin arasındadır (ör. 3. yıl: vadeli %17, spot %16, başa baş ≈ %15,90). Spot faizler vadeyle azalsaydı sıra tersine dönerdi: başa baş en yüksek, vadeli en düşük.",
      k: "1009 resmi not s. 166, 168"
    },
    {
      s: "1 yıllık spot faiz **%10**, 2 yıllık spot faiz **%12** ise (yıllık, kesikli) 1 yıl sonra başlayacak 1 yıl vadeli faiz oranı (F₁,₁) yaklaşık kaçtır?",
      c: ["%2,00", "%11,00", "%11,89", "%12,00", "%14,04"],
      d: 4,
      a: "(1 + F₁,₁) = 1,12² / 1,10 = 1,2544 / 1,10 = 1,1404 → F₁,₁ ≈ **%14,04**. %11 iki spot faizin ortalaması, %11,89 bu eğrinin 2 yıllık başa baş faizi, %2 iki spot faizin farkıdır. Eğri yükseldiği için vadeli faiz spot faizlerin üzerindedir.",
      k: "1009 resmi not s. 167"
    },
    {
      s: "**Başa baş faiz oranı (par rate)** neyi ifade eder?",
      c: ["Kuponlu tahvili nominal değerden işlem gördüren faizi", "Kuponsuz hazine tahvillerinin vade sonundaki getirisini veren sıfır faizi", "Gelecekte başlayacak bir dönem için bugünden belirlenen faizi", "Tahvilin piyasa fiyatını kupon tutarına eşitleyen iskonto oranını", "Spot faizlerin aritmetik ortalamasından türetilen ortalama faizi"],
      d: 0,
      a: "Başa baş eğrisi, kupon ödeyen devlet tahvilinin **nominal değerde (100) işlem görmesini** sağlayan faizleri gösterir; bu faizlerde **kupon oranı başa baş faize eşittir**. Kuponsuz tahvillerin faizi **spot (sıfır) faizdir**, gelecekte başlayacak dönem için bugünden belirlenen faiz ise **vadeli faizdir**.",
      k: "1009 resmi not s. 166"
    },
    {
      s: "Notlara göre **spot faiz oranları** ile **vadeli faiz oranları** arasındaki matematiksel ilişki hangisidir?",
      c: ["Spot faiz, vadeli faizlerin aritmetik ortalamasıdır", "Spot faiz, vadeli faizlerin en yükseğine eşittir", "Vadeli faiz, spot faizlerin geometrik ortalamasıdır", "Spot faiz, vadeli faizlerin geometrik ortalamasıdır", "Vadeli faiz, spot faizlerin toplamına eşittir"],
      d: 3,
      a: "Spot faizler **vadeli faizlerin geometrik ortalamasına** eşittir: zₙ = [(1 + F₀,₁) × (1 + F₁,₁) × … ]^(1/n) − 1. Örnek: √(1,15 × 1,16) − 1 ≈ %15,50 = 2 yıllık spot faiz. Bu yüzden vadeli faizler tahvil değerlemesinde de kullanılabilir.",
      k: "1009 resmi not s. 168"
    },
    {
      s: "Spot faizler 1, 2 ve 3 yıl için sırasıyla **%10, %11 ve %12**'dir. 3 yıl vadeli, yıllık **%8** kupon ödeyen, 100 TL nominal değerli tahvilin **arbitrajsız** fiyatı yaklaşık kaç TL'dir?",
      c: ["90,39", "90,64", "92,67", "95,03", "100,00"],
      d: 1,
      a: "Her nakit akışı **kendi vadesinin spot faiziyle** iskonto edilir: 8/1,10 + 8/1,11² + 108/1,12³ = 7,27 + 6,49 + 76,87 ≈ **90,64 TL**. Tüm akışları %12 ile iskontolamak 90,39'u, %11 ile 92,67'yi, %10 ile 95,03'ü verir.",
      k: "1009 resmi not s. 170"
    },
    {
      s: "Spot faizlerle hesaplanan adil değeri **83,44 TL** olan bir tahvil piyasada **85 TL**'den işlem görüyor. Arbitrajcı ne yapar ve risksiz kazancı ne olur?",
      c: ["Tahvilde uzun, sentetik portföyde kısa pozisyon; 1,56 TL", "Tahvilde ve sentetik portföyde uzun pozisyon; 1,56 TL", "Tahvilde uzun, sentetik portföyde kısa pozisyon; 85 TL", "Hiçbir işlem yapmaz; fark vadeye kadar verim yoluyla kendiliğinden kapanır", "Tahvilde kısa, sentetik portföyde uzun pozisyon; 1,56 TL"],
      d: 4,
      a: "Tahvil olması gerekenden **pahalı** olduğu için tahvil **satılır (kısa)**, aynı nakit akışlarını veren kuponsuz tahvillerden kurulu **sentetik portföy alınır (uzun)**. Kısa pozisyon geliri uzun pozisyon maliyetinden büyüktür; fark 85 − 83,44 = **1,56 TL** risksiz kazançtır. Tahvil ucuz olsaydı tersi yapılırdı.",
      k: "1009 resmi not s. 170-171"
    },
    {
      s: "0,5 yıl vadeli, yıllık %10 kuponlu (6 ayda bir ödemeli) tahvil 96,25 TL'den, 1 yıl vadeli, yıllık %8 kuponlu (6 ayda bir ödemeli) tahvil 94,50 TL'den işlem görüyor. Bootstrapping ile bulunan **1 yıllık iskonto faktörü (D₂)** yaklaşık kaçtır?",
      c: ["0,8381", "0,8410", "0,8702", "0,8734", "0,9087"],
      d: 3,
      a: "Önce 105 × D₁ = 96,25 → D₁ ≈ 0,9167. Sonra 4 × D₁ + 104 × D₂ = 94,50 → D₂ = (94,50 − 3,67) / 104 ≈ **0,8734**. 0,9087 ilk kuponu yok saymaktan, 0,8702 kuponu iskontolamadan düşmekten, 0,8381 yıllık 8 TL'yi altı aylık kupon sanmaktan, 0,8410 da kalan tutarı 104 yerine 108'e bölmekten gelir.",
      k: "1009 resmi not s. 172"
    }
  ]
});
