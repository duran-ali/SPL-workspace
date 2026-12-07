SPL.gun("1009", 12, {
  okuma: `
## Bugünün haritası
**James Tobin'in Portföy Seçimi Teoremi (1958):** risksiz varlık işin içine girince yatırımcının kararı **birbirinden bağımsız iki aşamaya** ayrılır. **Varlık bileşim doğrusunu (VBD, Capital Allocation Line)**, **ödünç veren ve ödünç alan portföyleri** ve tüm yatırımcılar için aynı olan **en üstün riskli portföyü** öğreniyor, ardından üç çözümlü örnekle konuyu pekiştiriyoruz.

1. Tobin ve Keynes'e yönelik eleştiri
2. İki aşamalı karar: Portföy Seçimi Teoremi
3. Risksiz varlıkla portföyün getiri ve riski
4. Varlık bileşim doğrusu, ödünç veren ve ödünç alan portföyler
5. Çözümlü örnekler

---

## 1. Tobin'in çıkış noktası
- Markowitz, yatırımcıların **yalnız riskli varlıklardan** seçim yaptığını varsayar. Gerçekte yatırımcılar riski kontrol etmek için **çok düşük riskli varlıklara veya nakde** de yer verir.
- **James Tobin, 1958:** risksiz varlıkların etkisini ekleyerek Markowitz'in teorisini **geliştirmiş ve basitleştirmiştir**. Çalışma, Keynes'in **Likidite Tercihi Teorisi**'ndeki iki noktanın gerçekçi olmadığı görüşüne dayanır:
  1. Yatırımcıların gelecekteki faiz beklentilerinin **çok yavaş değişeceği** varsayımı,
  2. Yatırımcıların **ya riskli varlığı ya nakdi** seçeceği (tek tercih) inancı.
- Tobin ikisini de reddeder: belirsizlik altında hiçbir rasyonel yatırımcının "kumar oynaması" beklenmez; servet riskli ve risksiz varlıklar arasında **paylaştırılır**.

## 2. Portföy Seçimi Teoremi
> [!ezber] **I. aşama:** yatırımcı riske karşı tutumuna göre ne kadar **risksiz** ve ne kadar **riskli** varlık tutacağına karar verir. **Kişisel** tercihe bağlıdır; **kişiden kişiye değişir**.
> **II. aşama:** portföyün riskli kısmını oluşturacak varlıklar seçilir; etkin sınırda tüm diğer etkin portföylerden **üstün olan tek portföy** belirlenir. Bu portföy **tüm yatırımcılar için aynıdır**, kişiden kişiye değişmez.
> İki karar **birbirinden tamamen bağımsızdır** (ayrım).

## 3. Risksiz varlıkla portföy
**Risksiz varlık:** getirisi kesin olarak bilinen araç (hazine bonosu, devlet tahvili; devletin geri ödeyememe riski olmadığı kabul edilir). Standart sapması **sıfırdır**.

> [!ezber] w: riskli varlığın ağırlığı
> **σₚ = w × σᵢ**
> **E(Rₚ) = w × E(Rᵢ) + (1 − w) × R_f**
> w = σₚ / σᵢ yazılırsa: **E(Rₚ) = R_f + [(E(Rᵢ) − R_f) / σᵢ] × σₚ**
> Bu bir **doğrudur**: getiri eksenini **R_f**'de keser, eğimi **(E(Rᵢ) − R_f) / σᵢ**'dir.

## 4. Varlık bileşim doğrusu (VBD)
- R_f ile riskli A portföyünü birleştiren doğru (Şekil 3.11) **varlık bileşim doğrusudur** (Capital Allocation Line).
- **R_f ile A arasındaki** noktalar: portföyde risksiz varlık da var → **ödünç veren portföyler**.
- **A'nın sağındaki** noktalar: yatırımcı **risksiz faizle borçlanıp** tümünü riskli portföye yatırır → **ödünç alan portföyler**.
- Yatırımcı, aynı riskte daha yüksek getiri sunan **daha dik** doğruyu tercih eder. En iyi doğru **etkin sınıra teğet** olandır (R_fC). Teğet noktadaki **C portföyü**, etkin portföyler içinde **en üstün** olandır: Tobin'in "tüm yatırımcılar için aynı" portföyü.
- Riske duyarlı A yatırımcısı R_fC üzerinde **ödünç veren** (A2), risk iştahı yüksek B yatırımcısı **C'nin sağında ödünç alan** bir portföy seçer; ikisi de Markowitz'teki seçimlerinden (A1, B1) **daha yüksek fayda** elde eder.

> [!dikkat] Tobin'in bu fikri, ileride **Finansal Varlık Fiyatlama Modeli**'nin temelini oluşturur. Ama teorem etkin sınır belirlendikten **sonraki** seçimi kolaylaştırır; **sınırın tanımlanmasındaki** tahmin ve hesap yükünü azaltmaz.

## 5. Çözümlü örnekler
> [!bilgi] **Örnek 3.4:** A: E = %30, σ = 0,40; B: E = %20, σ = 0,25; ρ = 0.
> - %10 A + %90 B: E = 0,1 × 0,30 + 0,9 × 0,20 = **%21**; σ = √(0,1² × 0,4² + 0,9² × 0,25²) ≈ **%22,85** (ρ = 0 olduğu için son terim sıfır)
> - Genel: E = 0,10w_A + 0,20; σ = √(0,2225w_A² − 0,125w_A + 0,0625)
> - R_f = %6 eklenir; eğimin maksimum olduğu w_A = %40,11 ile VBD: **E(Rₚ) = 0,06 + 0,8207σₚ**
> - VBD üzerinde getirisi %30 olan portföyün riski 0,24 / 0,8207 ≈ **%29,24**; aynı getirili A'nın riski 0,40'tır → VBD portföyü **daha az riskli**.
> - Getiri %6 → σ = 0; %20 → σ = %17,06; %30 → σ = %29,24.
> - U = E − 0,5 × 4 × σ²: U(%6) = 0,06; U(%20) = **0,1418** (en yüksek); U(%30) = 0,1290 → optimal: getiri %20, risk %17,06.

> [!bilgi] **Örnek 3.5:** Hedef net reel getiri %5, beklenen enflasyon %10, işlem maliyeti %1, R_f = %8. Brüt nominal hedef: 1,05 × 1,10 × 1,01 − 1 ≈ **%17**. Köşe portföyleri A (%22; %30), B (%20; %25), C (%15; %20). Hedefi karşılayanlar A ve B; riski düşük olan **B** seçilir. w × 0,20 + (1 − w) × 0,08 = 0,17 → **%75 B, %25 risksiz varlık**.

> [!bilgi] **Örnek 3.6:** Vergi sonrası hedef %12, vergi %20 → vergi öncesi hedef 0,12 / 0,80 = **%15**. Öncelik riske göre düzeltilmiş getiri (Sharpe). Portföy 2'nin getirisi tam %15 olsa da Sharpe'ı (0,23) düşüktür; Sharpe'ı yüksek **Portföy 1 (%18; 0,33)** ve **Portföy 3 (%14; 0,25)** birleştirilir: w × 0,18 + (1 − w) × 0,14 = 0,15 → **%25 Portföy 1, %75 Portföy 3**.
`,
  sorular: [
    {
      s: "James Tobin'in 1958 tarihli çalışması, Keynes'in hangi teorisindeki varsayımların gerçekçi olmadığı görüşüne dayanır?",
      c: ["Likidite Tercihi Teorisi", "Miktar Teorisi", "Etkin Piyasalar Hipotezi", "Arbitraj Fiyatlama Teorisi", "Tek Endeks Modeli"],
      d: 0,
      a: "Tobin, Keynes'in **Likidite Tercihi Teorisi**'ndeki iki noktayı reddeder: faiz beklentilerinin çok yavaş değişeceği ve yatırımcının ya riskli varlığı ya nakdi seçeceği varsayımları.",
      k: "1009 resmi not s. 49"
    },
    {
      s: "Portföy Seçimi Teoremi'ne göre yatırımcının iki aşamalı kararında **tüm yatırımcılar için aynı** sonucu veren aşama hangisidir?",
      c: ["Risksiz varlığa ayrılacak payın belirlenmesi", "Borçlanma tutarının belirlenmesi", "En üstün riskli portföyün seçimi", "Yatırımcının risk toleransının ölçülmesi", "Kayıtsızlık eğrisinin çizilmesi"],
      d: 2,
      a: "İkinci aşamada etkin sınırda tüm diğer etkin portföylerden **üstün olan tek riskli portföy** belirlenir; bu portföy **tüm yatırımcılar için aynıdır**. Riskli ve risksiz varlık oranı ise (I. aşama) kişisel tercihe bağlıdır ve kişiden kişiye değişir.",
      k: "1009 resmi not s. 50"
    },
    {
      s: "Standart sapması **%25** olan riskli bir portföyün **%60**'ı ve risksiz varlığın **%40**'ı ile oluşturulan portföyün standart sapması kaçtır?",
      c: ["%25", "%20", "%15", "%10", "%6,25"],
      d: 2,
      a: "Risksiz varlığın standart sapması sıfır olduğu için σₚ = w × σᵢ = 0,60 × %25 = **%15**.",
      k: "1009 resmi not s. 50"
    },
    {
      s: "Riskli portföyün beklenen getirisi **%14**, standart sapması **%20** ve risksiz faiz **%6** ise varlık bileşim doğrusunun **eğimi** kaçtır?",
      c: ["0,30", "0,70", "0,08", "0,40", "1,00"],
      d: 3,
      a: "Doğrunun eğimi (E(Rᵢ) − R_f) / σᵢ = (0,14 − 0,06) / 0,20 = **0,40**. Doğru getiri eksenini R_f = %6'da keser: E(Rₚ) = 0,06 + 0,40σₚ.",
      k: "1009 resmi not s. 51"
    },
    {
      s: "Varlık bileşim doğrusu üzerinde, riskli portföyün **sağında** yer alan portföylere ne ad verilir?",
      c: ["Ödünç alan portföyler", "Ödünç veren portföyler", "Minimum varyans portföyleri", "Köşe portföyleri", "Risksiz portföyler"],
      d: 0,
      a: "Riskli portföyün sağındaki noktalarda yatırımcı **risksiz faiz oranından borçlanıp** parayı riskli portföye yatırır; bunlar **ödünç alan portföylerdir**. R_f ile riskli portföy arasındakiler risksiz varlık içerir ve **ödünç veren portföylerdir**.",
      k: "1009 resmi not s. 51-52"
    },
    {
      s: "Bir yatırımcının brüt nominal hedef getirisi **%14**'tür. Beklenen getirisi **%20** olan köşe portföyünü **%8**'lik risksiz varlıkla birleştirerek hedefe ulaşmak isterse köşe portföyüne yüzde kaç ayırmalıdır?",
      c: ["%30", "%40", "%50", "%60", "%70"],
      d: 2,
      a: "w × 0,20 + (1 − w) × 0,08 = 0,14 → 0,12w = 0,06 → **w = %50**. Kalan %50 risksiz varlığa yatırılır.",
      k: "1009 resmi not s. 57-58"
    },
    {
      s: "Vergi sonrası **%12,8** getiri hedefleyen ve **%20** gelir vergisine tabi bir yatırımcı, beklenen getirileri **%18** ve **%14** olan iki köşe portföyünü birleştirecektir. %18'lik portföye yüzde kaç ayırmalıdır?",
      c: ["%25", "%40", "%60", "%75", "%50"],
      d: 4,
      a: "Vergi öncesi hedef = 0,128 / (1 − 0,20) = %16. w × 0,18 + (1 − w) × 0,14 = 0,16 → 0,04w = 0,02 → **w = %50**.",
      k: "1009 resmi not s. 58"
    },
    {
      s: "Tobin'in Portföy Seçimi Teoremi için hangisi **doğrudur**?",
      c: ["Etkin sınırın belirlenmesindeki hesap yükünü ortadan kaldırmıştır", "Yatırımcıların yalnız riskli varlıklara yatırım yaptığını varsayar", "Riskli ve risksiz varlık oranının herkes için aynı olduğunu söyler", "Etkin sınır belirlendikten sonra seçimi kolaylaştırır", "Markowitz modelini daha karmaşık hâle getirmiştir"],
      d: 3,
      a: "Teorem, etkin sınır belirlendikten **sonra** yatırımcının seçim yapmasını kolaylaştırır ve Ortalama-Varyans Modeli'ni bir anlamda **basitleştirir**; ama sınırın tanımlanmasına ilişkin bir kolaylık içermez, tahmin ve hesap çokluğu sorunu sürer. Riskli-risksiz oranı kişiden kişiye değişir.",
      k: "1009 resmi not s. 50, 52-53"
    }
  ]
});
