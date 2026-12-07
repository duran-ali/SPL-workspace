SPL.gun("1009", 16, {
  okuma: `
## Bugünün haritası
İkinci varlık fiyatlama modeline giriş: **arbitraj** kavramı ve **faktör modelleri**. **Tek faktör** ve **çok faktörlü** modellerle getirinin beklenen kısmı, sistematik sürprizleri ve şirkete özgü bileşeni nasıl ayrıştırılır; **çok faktörlü Menkul Kıymet Pazarı Doğrusu** ile beklenen getiri nasıl hesaplanır?

1. FVFM'den AFT'ye: arbitraj ve "arbitraj imkânı olmaması"
2. Faktör modelleri neden gerekir?
3. Tek faktör modeli
4. Çok faktörlü modeller
5. Faktör modelleriyle risk yönetimi
6. Çok faktörlü Menkul Kıymet Pazarı Doğrusu

---

## 1. Arbitraj
- Standart FVFM ve türevleri (sıfır betalı, tüketim temelli, dönemlerarası FVFM) **Ortalama-Varyans etkinliğine** dayanır.
- Riskli varlık fiyatlarını açıklamada **çok faktörlü yaklaşım** formel olarak ilk kez **Ross (1976, 1977)** tarafından geliştirildi. Ross, getirileri belirleyen süreç veri iken fiyatların **"arbitraj imkânı olmaması" (no-arbitrage)** koşuluyla nasıl belirlendiğini gösterir.

> [!ezber] **Arbitraj:** varlıkların **yanlış fiyatlanmasından yararlanarak risksiz kâr** elde etmek; aynı/benzer nitelikli ama farklı fiyatlı bir varlığı **eşanlı** alıp satmak.
> Sermaye Piyasası Teorisinin en temel ilkesi: denge fiyatları rasyonel olduğu için **arbitraj imkânı yoktur**.
> Faktör modelleri ile arbitraj olmaması koşulunu birleştirerek risk-getiri ilişkisini açıklayan yaklaşım: **Arbitraj Fiyatlama Teorisi (AFT)**.

- Çok faktörlü modeller, **çok boyutlu** sistematik riski (ekonomik çevrim ve büyüme, faiz, enflasyon, enerji fiyatları vb.) ayrıntılı incelemeyi ve her faktöre duyarlılığı ölçüp yönetmeyi sağlar.

## 2. Faktör modelleri
Tek endeks (pazar) modelinde pazar getirisi tüm makro faktörleri yansıtan **tek bir faktördür**. Ama özellikle belirli risk kaynaklarına maruziyet ölçülmek istendiğinde, temsilî bir endeks yerine **nihai risk kaynağı olan faktörlere** odaklanmak daha yararlıdır. **Faktör modelleri**, belirli bir dönemde getirileri etkileyen farklı faktörleri tanımlayıp ölçülebilir hâle getirir.

## 3. Tek faktör modeli
Getirideki belirsizliğin iki kaynağı: **ortak makroekonomik faktör** ve **şirkete özgü olaylar**.

> [!ezber] **rᵢ = E(rᵢ) + βᵢF + εᵢ**
> E(rᵢ): dönem başındaki beklenen getiri; **F: faktörün beklenen değerinden sapması** (beklenen değeri **sıfır**); βᵢ: faktöre duyarlılık; εᵢ: şirkete özgü hata (beklenen değeri **sıfır**).
> εᵢ'lerin **kendi aralarında ve F ile korelasyonsuz** olduğu varsayılır.

> [!bilgi] **Örnek 5.1:** Faktör, reel GSYH büyümesindeki beklenmeyen değişim. Beklenen büyüme %5, A'nın duyarlılığı 1,25. Büyüme **%4,20** gerçekleşirse F = −%0,80 ve A'nın getirisi beklenenden 1,25 × (−0,80) = **%1 düşük** olur (artı şirkete özgü εA).

- Tek faktörlü modelde (örneğin pazar portföyü) **her menkul kıymetin her faktöre duyarlılığının aynı** olduğu varsayılmış olur. Duyarlılıklar farklıysa tek değişken önemli nüansları kaçırır; bu yüzden **çok faktörlü modeller** getirileri daha doğru açıklar.

## 4. Çok faktörlü modeller
> [!ezber] **rᵢ = E(rᵢ) + βᵢ₁F₁ + βᵢ₂F₂ + … + βᵢⱼFⱼ + εᵢ**
> βᵢⱼ: **faktör duyarlılığı / faktör yükü / faktör betası**; Fⱼ beklenmeyen değişimler olduğu için beklenen değerleri sıfırdır.
> Koşullar: farklı varlıkların hata terimleri korelasyonsuz; hata terimleri faktörlerle korelasyonsuz.

> [!bilgi] **Örnek 5.2:** B hissesi; β_GSYH = 1,20, β_ENF = 0,80, β_R = −0,50. Beklentiler: büyüme %5, enflasyon %4, faiz %6. Gerçekleşen: %5,5; %6; %6.
> Sistematik katkı = 1,20 × 0,5 + 0,80 × 2 − 0,50 × 0 = **%2,20**
> Şirkete özgü sürpriz (yeni strateji) = %2; beklenen getiri %15,40 → gerçekleşen getiri = 15,40 + 2,20 + 2,00 = **%19,60**.

## 5. Risk yönetimi
Çok faktörlü modeller, yatırımcının çeşitli makro risklere **maruziyetini ölçmesini** ve korunma portföyleri kurmasını sağlar. Belirli bir riskten korunmak isteyen, o faktör betasıyla **aynı büyüklükte ama ters işaretli** bir pozisyon alır (genellikle türev araçlarla).

## 6. Çok faktörlü MKPD
- Çok faktörlü modeller **ampiriktir**; bir anlamda **ateoriktir**: beklenen getirinin (E(rᵢ)) nasıl belirlendiğini söylemez. Bunu açıklayan bir **denge teorisine** ihtiyaç vardır (FVFM'deki MKPD bunun en bilinen örneğidir).

> [!ezber] **E(r) = r_f + β_GSYH × RP_GSYH + β_ENF × RP_ENF + β_R × RP_R**
> Basit MKPD'nin genelleştirilmesidir: tek faktörlüde tek risk primi (E(r_M) − r_f) varken, çok faktörlüde **her faktörün ayrı risk primi** vardır.
> Bir faktörün risk primi, o faktöre betası **1**, diğer faktörlere betası **0** olan portföyün risk primi olarak düşünülebilir.

- Temel fark: çok faktörlü MKPD'de bir faktörün **risk primi ve/veya duyarlılık negatif olabilir**. Örneğin faiz betası pozitif bir hisse, faiz beklenmedik biçimde yükselince kazandırır; faiz riskine karşı **koruma** sağladığı için yatırımcılar daha düşük getiriye, yani **negatif risk primine** razı olabilir.

> [!bilgi] **Örnek 5.3:** r_f = %6; risk primleri GSYH %4, enflasyon %2, faiz −%6. B için: 6 + 1,20 × 4 + 0,80 × 2 + (−0,50) × (−6) = 6 + 4,8 + 1,6 + 3,0 = **%15,40**.
`,
  sorular: [
    {
      s: "Notlara göre **arbitraj** nasıl tanımlanır?",
      c: ["Uzun vadede yüksek getiri elde etmek için risk almak", "Yanlış fiyatlamadan yararlanarak risksiz kâr elde etmek", "Portföyü pazar endeksine göre yeniden dengelemek", "Riskli varlığı risksiz faizle borçlanarak almak", "Getirisi yüksek varlıklara yoğunlaşmak"],
      d: 1,
      a: "Arbitraj, varlıkların **yanlış fiyatlanmasından yararlanarak risksiz bir şekilde kâr** elde etme işlemidir: aynı/benzer nitelikli ama farklı fiyatlardan işlem gören bir varlık eşanlı olarak alınıp satılır.",
      k: "1009 resmi not s. 78"
    },
    {
      s: "Riskli varlıkların fiyatlarını açıklamada **çok faktörlü yaklaşımı** formel olarak ilk kez kim geliştirmiştir?",
      c: ["Markowitz", "Sharpe", "Ross", "Fama ve French", "Carhart"],
      d: 2,
      a: "Çok faktörlü yaklaşım formel olarak ilk kez **Ross (1976, 1977)** tarafından geliştirilmiştir; Ross'un yaklaşımı arbitraj imkânı olmaması koşuluna dayanır.",
      k: "1009 resmi not s. 78"
    },
    {
      s: "Tek faktör modelinde (rᵢ = E(rᵢ) + βᵢF + εᵢ) **F** terimi neyi ifade eder ve beklenen değeri kaçtır?",
      c: ["Pazarın beklenen getirisi; risksiz faize eşit", "Faktörün beklenen değerinden sapması; sıfır", "Şirkete özgü sürpriz; bir", "Faktöre duyarlılık; bir", "Risksiz faiz oranı; pozitif"],
      d: 1,
      a: "F, ortak makroekonomik faktörün **beklenen değerinden sapmasıdır** (beklenmeyen değişim); bu yüzden **beklenen değeri sıfırdır**. Şirkete özgü bileşen εᵢ'nin beklenen değeri de sıfırdır.",
      k: "1009 resmi not s. 79"
    },
    {
      s: "Tek faktörlü bir modelde faktör, reel GSYH büyümesindeki beklenmeyen değişimdir. Beklenen büyüme **%4**, gerçekleşen **%3** ve hissenin faktör duyarlılığı **0,8** ise makro sürprizin hisse getirisine etkisi nedir?",
      c: ["+%0,8", "−%1,0", "−%3,2", "−%0,8", "+%2,4"],
      d: 3,
      a: "βᵢ × F = 0,8 × (%3 − %4) = 0,8 × (−%1) = **−%0,8**. Hissenin getirisi, beklenen getirisinden makro sürpriz nedeniyle 0,8 puan düşük olur (şirkete özgü bileşen hariç).",
      k: "1009 resmi not s. 79"
    },
    {
      s: "Notlara göre **tek faktörlü modellerin** yetersiz kalmasının nedeni hangisidir?",
      c: ["Şirkete özgü riski modelin dışında bırakıp yalnızca makro riski ölçmeleri", "Tüm varlıkların faktöre duyarlılığının aynı varsayılması", "Risksiz faiz oranını beklenen getiri hesabına hiç katmamaları", "Faktörün gerçekleşen değerini her dönem sıfır kabul etmeleri", "Parametre sayısı arttıkça tahminlerin hızla karmaşıklaşması"],
      d: 1,
      a: "Pazar portföyünü tek faktör alan bir modelde **her menkul kıymetin her risk faktörüne duyarlılığının aynı olduğu** varsayılmış olur. Duyarlılıklar farklıysa tek değişken önemli nüansları ihmal eder; çok faktörlü modeller getirileri daha doğru açıklar.",
      k: "1009 resmi not s. 79"
    },
    {
      s: "Bir hissenin faktör betaları: büyüme **1,5**, enflasyon **0,6**, faiz **−0,4**. Beklentiler büyüme %3, enflasyon %4, faiz %6; gerçekleşenler sırasıyla **%3,5, %5 ve %7**'dir. Sistematik faktörlerin getiriye toplam katkısı kaçtır?",
      c: ["%1,35", "%1,75", "%0,55", "%2,10", "%0,95"],
      d: 4,
      a: "Katkı = 1,5 × (3,5 − 3) + 0,6 × (5 − 4) − 0,4 × (7 − 6) = 0,75 + 0,60 − 0,40 = **%0,95**. Faiz betası negatif olduğu için beklenmeyen faiz artışı getiriyi düşürür.",
      k: "1009 resmi not s. 80"
    },
    {
      s: "Risksiz faiz **%5**; bir hissenin faktör betaları GSYH **0,9**, enflasyon **0,5**, faiz **−0,3**; faktör risk primleri sırasıyla **%6, %2 ve −%4**'tür. Çok faktörlü MKPD'ye göre beklenen getiri kaçtır?",
      c: ["%11,40", "%13,80", "%10,20", "%12,60", "%7,20"],
      d: 3,
      a: "E(r) = 5 + 0,9 × 6 + 0,5 × 2 + (−0,3) × (−4) = 5 + 5,4 + 1,0 + 1,2 = **%12,60**. Negatif beta ile negatif primin çarpımı pozitiftir; işareti ihmal etmek %10,20 verir.",
      k: "1009 resmi not s. 81-82"
    },
    {
      s: "Çok faktörlü MKPD'de bir faktörün risk primi için notlarda hangisi belirtilmiştir?",
      c: ["Her faktör için pazar risk primine (E(r_M) − r_f) eşit alınır", "Sıfırın altına düşemez; aksi hâlde arbitraj imkânı doğar", "Yalnızca makro faktörler için tanımlıdır, diğerleri için sıfırdır", "Korunma sağlayan faktörlerde negatif olabilir", "Tüm faktörler için aynıdır, yalnızca betalar farklılaşır"],
      d: 3,
      a: "Tek faktörlüden farklı olarak çok faktörlü MKPD'de risk primi ve/veya duyarlılık **negatif** olabilir: örneğin faiz betası pozitif bir hisse faiz riskine karşı koruma sağladığı için yatırımcılar **daha düşük getiriye (negatif prime)** razı olabilir. Her faktörün ayrı risk primi vardır.",
      k: "1009 resmi not s. 81-82"
    }
  ]
});
