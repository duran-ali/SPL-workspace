SPL.gun("1009", 15, {
  okuma: `
## Bugünün haritası
Betanın ekonomik anlamı, **Menkul Kıymet Pazarı Doğrusu (MKPD)**, yanlış fiyatlanmış varlıklar ve **alfa**, betanın iki tahmin yöntemi ve **karakteristik doğru**, son olarak FVFM'nin test edilebilirliği, **endeks modeli** ve **pazar modeli**.

1. Betanın ekonomik ve sektörel yorumu
2. Menkul Kıymet Pazarı Doğrusu (MKPD) ve SPD ile farkı
3. Yanlış fiyatlama, dengeye dönüş ve alfa
4. Betanın tahmini ve karakteristik doğru
5. Ex ante – ex post getiriler ve endeks modeli
6. Pazar modeli

---

## 1. Betanın yorumu
Beta, varlığın piyasadaki **sistematik şoklara** (faiz kararları, enflasyon, büyüme) duyarlılığını gösterir. **Risksiz varlığın betası 0**, piyasa portföyünün (örneğin BIST 100) betası **1**'dir; hisselerin ortalama betası 1 civarındadır.

| Beta | Karakter |
|---|---|
| **β > 1 (agresif)** | Piyasaya aşırı duyarlı, yüksek sistematik risk; piyasa yükselirken daha çok kazandırır, düşerken daha sert düşer |
| **0 < β < 1 (defansif)** | Piyasaya sınırlı tepki, makro şoklardan daha az etkilenir |
| **β < 0 (negatif)** | Piyasayla **ters yönde** hareket; portföyde **"sigorta"** işlevi görebilir. Varlıklar sistematik şoklardan genellikle paralel etkilendiği için **kalıcı negatif betalı hisse bulmak zordur** |

> [!bilgi] Konjonktüre duyarlı sektörlerin (büyük bankalar, otomotiv, dayanıklı tüketim vb.) betaları genellikle **1'in üzerinde**; durgunlukta bile tüketimden vazgeçilmeyen **temel gıda, perakende ve elektrik dağıtımı** gibi defansif sektörlerinki **1'in altındadır**. Aynı sektörde bile finansal kaldıraç, gelir kompozisyonu ve yönetim stratejisi betayı değiştirir.

## 2. Menkul Kıymet Pazarı Doğrusu (MKPD)
Varlığın risk primi **betası ile pazar risk primi çarpımıdır: β[E(r_M) − r_f]**. Dikey eksende beklenen getiri, **yatay eksende beta** olan ve **r_f**'den geçen bu doğru **MKPD**'dir. Pazarın betası 1 olduğu için **eğimi pazar risk primine** eşittir.

| | SPD | MKPD |
|---|---|---|
| Risk ölçüsü | **Standart sapma** (toplam risk) | **Beta** (varlığın portföy varyansına katkısı) |
| Geçerli olduğu yer | Yalnız **etkin portföyler** | **Etkin portföyler ve tekil varlıklar** |

- MKPD, riski veri bir varlığın sağlaması gereken getiri için **benchmark**'tır. Dengede ve doğru fiyatlanmışsa **tüm varlıklar MKPD üzerindedir**.

## 3. Yanlış fiyatlama ve alfa
> [!ezber] MKPD'ye göre **sağlaması gereken getiri < beklenen getiri** → varlık **düşük fiyatlanmış (ucuz)**, **MKPD'nin üzerinde**.
> **Sağlaması gereken getiri > beklenen getiri** → **yüksek fiyatlanmış (pahalı)**, **MKPD'nin altında**.

- **Dengeye dönüş:** MKPD üzerindeki ucuz varlığa talep artar → **fiyat yükselir** → aynı nakit akışlarına daha yüksek bedel ödendiği için **beklenen getiri düşer** ve varlık doğruya iner. MKPD altındaki pahalı varlık satılır (yatırımcılar aynı betalı "pazar portföyü + risksiz varlık" bileşimine geçer) → **fiyat düşer, beklenen getiri yükselir**.

> [!ezber] **Alfa: α = E(rᵢ) − [r_f + βᵢ(E(r_M) − r_f)]** (beklenen getiri − FVFM'ye göre adil getiri)
> Menkul kıymet analizinin amacı **alfası sıfırdan farklı** varlıkları bulmaktır. Başlangıç noktası **pasif strateji**dir (endekse yatırım); yönetici **pozitif alfalıların** ağırlığını artırır, **negatif alfalılarınkini** azaltır.

> [!bilgi] **Örnek 4.1:** E(r_M) = %16, β = 1,25, r_f = %8 → gereken getiri = 8 + 1,25 × 8 = **%18**. Beklenen getiri %20 ise **α = %2**.

- Bilgi asimetrisi, işlem maliyetleri, vergiler, likidite kısıtları ve davranışsal önyargılar yüzünden piyasalar her zaman tam etkin değildir; **alfa yaratma fırsatı** tam da bu aksaklıklardan doğar. FVFM yine de en güçlü referans noktasıdır.

## 4. Betanın tahmini
> [!ezber] **Yöntem 1:** βᵢ = σᵢ_M / σ_M² = **σᵢ × ρᵢ_M / σ_M**
> **Yöntem 2:** tarihsel getirilerle basit doğrusal regresyon **rᵢₜ = aᵢ + bᵢ r_Mₜ + eᵢₜ**; eğim **bᵢ** betanın tahminidir. Bu regresyona **menkul kıymet karakteristik doğrusu** denir. eᵢₜ, getirinin pazarla açıklanamayan kısmından gelen hata terimidir.
> İki yöntem aynı betayı verir; ama **regresyon** tahminin güvenilirliğini **istatistiksel olarak sınamaya** (F testi, açıklanan değişkenlik, b katsayısının **t testi** ile anlamlılığı) imkân verdiği için **daha çok tercih edilir**.

> [!bilgi] **Örnek 4.2 (60 aylık veri, BIST 100):**
> | Hisse | Beta | R² |
> |---|---|---|
> | GARAN | **1,3755** | %87,44 |
> | THYAO | 0,9523 | %40,71 |
> | KENT | **0,3854** | %1,19 |
> R², hisse getirisindeki değişkenliğin ne kadarının endeksle açıklandığını gösterir. KENT'te ilişki çok zayıf; düşük beta endekse duyarlılığın düşük olduğunu gösterir.

## 5. Endeks modeli
- FVFM'yi test etmek için (1) pazarlanabilir **tüm** varlıkları içeren değer ağırlıklı pazar portföyü gerekir; bu **mümkün değildir**. (2) FVFM **beklenen (ex ante)** ilişkilere dayanır; gerçekte ise yalnız **gerçekleşmiş (ex post)** getiriler gözlenir.
- Bu yüzden uygulamada gözlenebilen ex post verilerle **endeks modeli** tahmin edilir:

> [!ezber] **rᵢ − r_f = αᵢ + βᵢ(r_M − r_f) + εᵢ** (artık getiriler üzerinden)
> Endeks modelinin betası FVFM'nin betasının **aynısıdır**; tek fark, teorik pazar portföyü yerine **gözlenebilen bir pazar endeksinin** kullanılmasıdır.
> **FVFM, bütün varlıklar için αᵢ'nin (beklenen değerinin) sıfır olmasını öngörür.** Endeks modeli formülasyonunda belirli bir dönem için gerçekleşen alfaların **ortalaması sıfır** olmalı ve alfalar **tesadüfi** (farklı dönemlerde birbirinden bağımsız) olmalıdır.

## 6. Pazar modeli
> [!ezber] **rᵢ − E(rᵢ) = βᵢ[r_M − E(r_M)] + εᵢ**
> Menkul kıymet getirisindeki **sürpriz** bileşen = beta × pazar getirisindeki sürpriz + **şirkete özgü** sürpriz. FVFM geçerliyse endeks modeline benzer; bu yüzden "endeks modeli" ve "pazar modeli" çoğunlukla **birbirinin yerine** kullanılır.
`,
  sorular: [
    {
      s: "Notlara göre **negatif betalı** bir varlık için hangisi söylenebilir?",
      c: ["Piyasayla aynı yönde ama piyasadan daha sert hareket eder", "Piyasayla ters yönde hareket edip sigorta işlevi görebilir", "Betası risksiz varlığınkiyle aynıdır", "Temel gıda gibi defansif sektörlerin tipik ve kalıcı özelliğidir", "Sistematik riski en yüksek varlıktır"],
      d: 1,
      a: "Negatif beta, varlığın **piyasayla ters yönde** hareket ettiğini gösterir ve portföyde \"sigorta\" görevi görebilir. Ancak varlıklar sistematik şoklardan genellikle paralel etkilendiği için **kalıcı negatif betaya sahip hisse bulmak oldukça zordur**. Risksiz varlığın betası 0'dır.",
      k: "1009 resmi not s. 69"
    },
    {
      s: "Notlara göre aşağıdaki sektörlerden hangisinin betasının **1'in altında** olması beklenir?",
      c: ["Otomotiv", "Dayanıklı tüketim", "Büyük ölçekli bankalar", "Elektrik dağıtımı", "Konjonktüre duyarlı sanayi"],
      d: 3,
      a: "Ekonomik durgunlukta bile tüketimden vazgeçilmeyen **temel gıda, perakende ve elektrik dağıtımı** gibi defansif sektörlerin betalarının 1'in altında olması beklenir. Bankalar, otomotiv ve dayanıklı tüketim gibi konjonktüre duyarlı sektörlerin betaları genellikle 1'in üzerindedir.",
      k: "1009 resmi not s. 69"
    },
    {
      s: "**MKPD** ile **SPD** karşılaştırıldığında hangisi **doğrudur**?",
      c: ["MKPD'de risk ölçüsü standart sapmadır", "SPD tekil varlıklar için de geçerlidir", "MKPD yalnızca etkin portföyler için geçerlidir", "SPD'nin eğimi betaya eşittir", "MKPD tekil varlıklar için de geçerlidir"],
      d: 4,
      a: "SPD'de risk standart sapmadır ve yalnız etkin portföyler için geçerlidir. MKPD'de risk ölçüsü **betadır** ve MKPD **hem etkin portföyler hem tekil riskli varlıklar** için geçerlidir. MKPD'nin eğimi pazar risk primine eşittir.",
      k: "1009 resmi not s. 70"
    },
    {
      s: "Beklenen getirisi, betasına göre MKPD'nin öngördüğü getiriden **yüksek** olan bir varlık için hangisi doğrudur?",
      c: ["Yüksek fiyatlanmıştır ve MKPD'nin altındadır", "Doğru fiyatlanmıştır", "Düşük fiyatlanmıştır; fiyatı yükselir", "Alfası negatiftir", "Fiyatı düşerek dengeye gelir"],
      d: 2,
      a: "Böyle bir varlık **düşük fiyatlanmıştır (ucuzdur)** ve **MKPD'nin üzerinde** yer alır; alfası pozitiftir. Artan talep fiyatı **yükseltir**, aynı nakit akışlarına daha yüksek bedel ödendiği için beklenen getiri düşer ve varlık MKPD'ye iner.",
      k: "1009 resmi not s. 70-71"
    },
    {
      s: "Risksiz faiz **%5**, pazarın beklenen getirisi **%13**, hissenin betası **1,5**'tir. Analist hissenin beklenen getirisini **%15** tahmin ediyor. Hissenin **alfası** ve fiyatlaması nedir?",
      c: ["+%2; düşük fiyatlanmış", "−%2; yüksek fiyatlanmış", "0; doğru fiyatlanmış", "+%10; düşük fiyatlanmış", "−%4,5; yüksek fiyatlanmış"],
      d: 1,
      a: "FVFM'ye göre gereken getiri = 5 + 1,5 × (13 − 5) = %17. α = 15 − 17 = **−%2**. Beklenen getiri gereken getiriden düşük olduğu için hisse **yüksek fiyatlanmıştır (pahalıdır)** ve MKPD'nin altında yer alır.",
      k: "1009 resmi not s. 71"
    },
    {
      s: "Standart sapması **%30** olan bir hissenin pazar ile korelasyonu **0,6**, pazarın standart sapması **%20**'dir. Hissenin betası kaçtır?",
      c: ["0,36", "0,60", "0,90", "1,50", "1,80"],
      d: 2,
      a: "βᵢ = σᵢ × ρᵢ_M / σ_M = 0,30 × 0,6 / 0,20 = **0,90**. (Kovaryans = 0,30 × 0,20 × 0,6 = 0,036; 0,036 / 0,04 = 0,90.)",
      k: "1009 resmi not s. 72"
    },
    {
      s: "Betanın tahmininde **regresyon yöntemi** (karakteristik doğru) neden daha çok tercih edilir?",
      c: ["Kovaryans yönteminden farklı ve daha yüksek beta verdiği için", "Pazar portföyünün varyansını gerektirmediği için", "Tahmin istatistiksel olarak sınanabildiği için", "Yalnız gelecek verilerle çalıştığı için", "Alfa katsayısını her durumda sıfır bulduğu için"],
      d: 2,
      a: "İki yöntem aynı örnek için **aynı betayı** verir; ancak regresyon yöntemi tahminin güvenilirliğini **istatistiksel olarak sınamaya** (F testi, açıklanan değişkenlik ve b katsayısının t testiyle anlamlılığı) imkân tanıdığı için daha çok tercih edilir.",
      k: "1009 resmi not s. 72"
    },
    {
      s: "Endeks modeli ile FVFM karşılaştırıldığında FVFM **αᵢ** için neyi öngörür?",
      c: ["Tüm varlıklar için pozitif olmasını", "Agresif varlıklar için negatif olmasını", "Betaya eşit olmasını", "Pazar risk primine eşit olmasını", "Bütün varlıklar için sıfır olmasını"],
      d: 4,
      a: "FVFM, **αᵢ'nin bütün varlıklar için sıfır** olmasını (beklenen değerinin sıfır olmasını) öngörür. Endeks modeli formülasyonunda ise belirli bir geçmiş dönemde gerçekleşen alfaların ortalaması sıfır olmalı ve alfalar tesadüfi olmalıdır.",
      k: "1009 resmi not s. 77"
    }
  ]
});
