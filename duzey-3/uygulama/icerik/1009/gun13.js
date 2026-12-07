SPL.gun("1009", 13, {
  okuma: `
## Bugünün haritası
Varlık fiyatlama modellerinin ilki: **Finansal Varlıkları Fiyatlama Modeli (FVFM, CAPM)**. Modelin amaçlarını, **Sermaye Pazarı Doğrusu (SPD)** ile ilişkisini, SPD'nin eksik kaldığı noktayı ve FVFM'nin **varsayımlarını** öğreniyoruz.

1. FVFM nedir, ne işe yarar?
2. Sermaye Pazarı Doğrusu ve riskin pazar fiyatı
3. SPD'nin sınırı ve FVFM'nin katkısı: beta
4. Yatırımcı davranışına ilişkin varsayımlar
5. Sermaye piyasasına ilişkin varsayımlar
6. Varsayımlar nasıl değerlendirilmeli?

---

## 1. FVFM
- Portföy teorisi ve sermaye pazarı teorisinden sonra riskli varlıkların fiyatlarını açıklayan **iki önemli model** geliştirildi: **FVFM** (bu bölüm) ve **Arbitraj Fiyatlama Modeli** (sonraki bölüm; çok faktörlü modellerin yolunu açtı).
- FVFM, sermaye pazarındaki **denge** koşullarını ve varlıkların **risk-beklenen getiri ilişkisini** matematiksel olarak açıklamak için geliştirilen **ilk (kısmi) denge modelidir**.
- Markowitz'in 1952 çalışmasından **12 yıl sonra** **William Sharpe, John Lintner ve Jan Mossin** tarafından birbirinden bağımsız ve neredeyse eş zamanlı geliştirildi (**Sharpe-Lintner-Mossin versiyonu**).

> [!ezber] **FVFM'nin iki amacı:**
> 1. Yatırım fırsatlarını değerlendirmede **benchmark (karşılaştırma ölçütü)** bir getiri belirlemek: tahmin edilen beklenen getiri ile dengede **sağlaması gereken (adil) getiri** arasındaki fark, riskli varlık seçiminin temel kriteridir; varlığın **yüksek, düşük veya doğru fiyatlanmış** olduğuna karar verilir.
> 2. **Henüz işlem görmeyen** varlıkların beklenen getirisini belirlemek (ilk kez halka arz edilecek hissenin fiyatı, önemli bir yatırım projesinin hisse getirisine etkisi).

- Ampirik testler FVFM'yi tümüyle desteklemese de kavramsal çerçevesinin gücü ve kullanışlılığı onu **en yaygın kullanılan** varlık fiyatlama modeli yapar.

## 2. Sermaye Pazarı Doğrusu (SPD)
Yatırımcının iyi çeşitlendirilmiş **etkin** bir portföyden bekleyebileceği getiri = **risksiz getiri** (paranın zaman değeri) + üstlenilen risk (standart sapma) karşılığındaki **risk primi**.

> [!ezber] **SPD: E(r_P) = r_f + σ_P × [(E(r_M) − r_f) / σ_M]**
> **(E(r_M) − r_f) / σ_M = riskin pazar fiyatı** (market price of risk)
> Basitçe: beklenen getiri = **zamanın fiyatı + riskin fiyatı × üstlenilen risk**

## 3. SPD'nin sınırı ve FVFM
- SPD'de risk **toplam volatilitedir** (standart sapma/varyans). Ama çeşitlendirmeyle yok edilebilen **sistematik olmayan risk** için yatırımcılar **risk primi talep etmez**.
- SPD yalnız iyi çeşitlendirilmiş portföyler (toplam risk = sistematik risk) için geçerlidir; **tekil varlıkların** toplam riski sistematik olmayan riski de içerdiği için **tekil varlıklar için risk-getiri ilişkisini açıklayamaz**.

> [!ezber] **FVFM**, riski **toplam risk yerine yalnız sistematik risk** olarak tanımlar ve bunu **beta (β)** ile ölçer: varlık getirisinin **pazar portföyü getirisindeki değişimlere duyarlılığı**. Böylece hem iyi çeşitlendirilmiş portföyler **hem de tekil varlıklar** için risk-getiri ilişkisi değerlendirilebilir.

## 4. Yatırımcı davranışına ilişkin varsayımlar
| Varsayım | Anlamı |
|---|---|
| **Riskten kaçınma** | Belirli getiride en düşük riski, belirli riskte en yüksek getiriyi seçerler (etkin sınır) |
| **Rasyonalite** | Varlıkları beklenen getiri ve varyansa göre analiz eder, **Ortalama-Varyans** modeline göre optimizasyon yaparlar |
| **Homojen beklentiler** | Beklenen getiri, varyans ve kovaryans tahminleri **herkes için aynıdır**; herkes aynı etkin sınıra ve aynı optimal riskli portföye ulaşır |
| **Aynı tek dönemlik yatırım ufku** | Herkesin elde tutma dönemi aynıdır; model yatırımcıların **kısa dönemli (miyopik)** baktığını varsayar |

## 5. Sermaye piyasasına ilişkin varsayımlar
1. **Tam rekabetçi piyasa:** çok sayıda yatırımcı; kimse fiyatı etkileyemez (**fiyat alıcı**).
2. **Varlıkların pazarlanabilirliği:** tüm yatırımlar alınıp satılabilen finansal varlıklar ve risksiz borçlanma/borç verme ile sınırlıdır.
3. **Başlangıç denge durumu:** dönem başında tüm varlıklar **doğru fiyatlanmıştır**; düşük veya yüksek fiyatlanmış varlık yoktur.
4. **Sonsuz bölünebilirlik:** servetten bağımsız olarak her varlığa istenen miktarda yatırım yapılabilir.
5. **Risksiz faizden sınırsız borç verme-borçlanma:** borç vermek (devlet borçlanma senedi almak) her zaman mümkün; risksiz faizden **borçlanmak** her zaman mümkün olmayabilir. Ama daha yüksek faizle borçlanıldığı varsayılsa da modelin **genel sonuçları değişmez**.
6. **Bilgiye engelsiz erişim:** anında, tam ve maliyetsiz.
7. **Sınırsız açığa satış.**
8. **Vergi ve işlem maliyeti yok:** işlem maliyetleri modele girerse getiri yatırımcının varlığa önceden sahip olup olmadığına göre değişir ve model çok karmaşıklaşır. Bu varsayım çoğu durumda **makuldür** (işlem maliyetleri ihmal edilebilir düzeyde). Vergi yoksa yatırımcı getirinin biçimine (temettü ya da sermaye kazancı) **kayıtsızdır**; temettü ve sermaye kazancı aynı oranla vergilendirilirse genel sonuçlar korunur.
9. **İstikrarlı faiz oranları:** faiz değişmez veya değişimler tam doğru öngörülür.

## 6. Varsayımların değerlendirilmesi
- Varsayımların çoğu gerçekçi değildir; ama bazılarını terk etmek veya esnetmek modelin **genel sonuçlarını değiştirmez**.

> [!ezber] Modern bilim felsefesine göre bir teori, **varsayımlarının gerçekçiliğinden çok**, olguları **açıklama** ve gelecekteki olguları **tahmin etme başarısıyla** değerlendirilmelidir. Üç soru: (i) varsayımlar gerçeklikten ne ölçüde saptırıyor, (ii) bizi hangi sonuçlara götürüyor, (iii) bu sonuçlar piyasanın fiilî davranışını ne ölçüde açıklıyor?
`,
  sorular: [
    {
      s: "Notlara göre **FVFM** hangi tür bir modeldir?",
      c: ["Çok faktörlü bir arbitraj modeli", "İlk (kısmi) denge modeli", "Teknik analiz modeli", "Tahvil değerleme modeli", "Performans ölçüm modeli"],
      d: 1,
      a: "FVFM, sermaye pazarındaki denge koşullarını ve risk-beklenen getiri ilişkisini matematiksel olarak açıklamak için geliştirilmiş **ilk (kısmi) denge modelidir**. Çok faktörlü modellerin yolunu açan model ise Arbitraj Fiyatlama Modeli'dir.",
      k: "1009 resmi not s. 59"
    },
    {
      s: "FVFM'nin standart versiyonunu birbirinden bağımsız olarak geliştiren isimler hangileridir?",
      c: ["Markowitz, Tobin ve Keynes", "Fama, French ve Carhart", "Sharpe, Lintner ve Mossin", "Gordon, Shapiro ve Williams", "Treynor, Jensen ve Sortino"],
      d: 2,
      a: "Markowitz'in 1952 çalışmasından 12 yıl sonra **William Sharpe, John Lintner ve Jan Mossin** birbirinden bağımsız çalışmalarla FVFM'yi neredeyse eş zamanlı geliştirmiştir; bu yüzden standart model Sharpe-Lintner-Mossin versiyonu olarak da anılır.",
      k: "1009 resmi not s. 59"
    },
    {
      s: "Aşağıdakilerden hangisi notlarda sayılan **FVFM'nin amaçlarından** biri **değildir**?",
      c: ["Varlığın sağlaması gereken getiriyi karşılaştırma ölçütü olarak belirlemek", "Varlığın yüksek veya düşük fiyatlanmış olduğuna karar vermek", "Halka arz edilecek bir hissenin beklenen getirisini belirlemek", "Teknik formasyonlarla alım-satım zamanını belirlemek", "Yatırım projesinin hisse getirisine etkisini öngörmek"],
      d: 3,
      a: "FVFM (1) benchmark bir getiri belirlemeye ve varlığın doğru fiyatlanıp fiyatlanmadığına karar vermeye, (2) henüz işlem görmeyen varlıkların (halka arz, yatırım projesi) beklenen getirisini belirlemeye yarar. Alım-satım zamanlaması teknik analizin konusudur.",
      k: "1009 resmi not s. 59"
    },
    {
      s: "Risksiz faiz **%5**, pazarın beklenen getirisi **%15** ve standart sapması **%20**'dir. Standart sapması **%12** olan **etkin** bir portföyün SPD'ye göre beklenen getirisi kaçtır?",
      c: ["%11", "%10", "%14", "%12", "%9"],
      d: 0,
      a: "E(r_P) = r_f + σ_P × [(E(r_M) − r_f) / σ_M] = 5 + 12 × (10 / 20) = 5 + 6 = **%11**. Riskin pazar fiyatı 0,5'tir.",
      k: "1009 resmi not s. 59-60"
    },
    {
      s: "SPD denklemindeki **(E(r_M) − r_f) / σ_M** terimine ne ad verilir?",
      c: ["Beta katsayısı", "Alfa", "Pazar risk primi", "Riskin pazar fiyatı", "Getiri/varyans oranı"],
      d: 3,
      a: "(E(r_M) − r_f) / σ_M terimi **riskin pazar fiyatıdır**; etkin portföyler için üstlenilen risk karşılığında talep edilebilecek risk primini ölçmeyi sağlar. E(r_M) − r_f tek başına pazar risk primidir.",
      k: "1009 resmi not s. 60"
    },
    {
      s: "Notlara göre SPD'nin **tekil riskli varlıklar** için risk-getiri ilişkisini açıklayamamasının nedeni hangisidir?",
      c: ["Risksiz faiz oranını hesaba hiç katmaması", "Tekil varlık riskinin çeşitlendirilebilir kısım içermesi", "Yalnızca betayı risk ölçüsü olarak kullanması", "Pazar portföyünün beklenen getirisini denkleme hiç katmaması", "Yalnızca kısa dönemli yatırımları kapsayabilmesi"],
      d: 1,
      a: "SPD'de risk toplam volatilitedir; çeşitlendirmeyle yok edilebilen sistematik olmayan risk için risk primi talep edilmez. **Tekil varlıkların toplam riski sistematik olmayan riski de içerdiği** için SPD bu varlıklar için ilişkiyi açıklayamaz. FVFM riski betayla ölçerek bu sorunu aşar.",
      k: "1009 resmi not s. 60"
    },
    {
      s: "FVFM varsayımlarından **homojen beklentiler** varsayımı neyi ifade eder?",
      c: ["Getiri, varyans ve kovaryans tahminleri herkeste aynıdır", "Tüm yatırımcıların servet büyüklükleri aynıdır", "Bütün yatırımcıların riskten kaçınma dereceleri birbirine eşittir", "Piyasadaki tüm varlıkların beklenen getirileri eşittir", "Faiz oranlarının hiç değişmeyeceği beklenir"],
      d: 0,
      a: "Homojen beklentiler varsayımına göre yatırımcıların varlık getirilerinin **beklenen değer, varyans ve kovaryans/korelasyon tahminleri aynıdır**; bu yüzden herkes aynı etkin sınıra ve aynı optimal riskli portföye ulaşır. Riskten kaçınma dereceleri ise farklı olabilir.",
      k: "1009 resmi not s. 61"
    },
    {
      s: "FVFM'nin **risksiz faiz oranından sınırsız borç verme-borçlanma** varsayımı için notlarda hangisi belirtilmiştir?",
      c: ["Risksiz faizden borçlanmak her yatırımcı için her zaman mümkündür", "Borç vermek mümkün değildir, yalnız borçlanılabilir", "Daha yüksek faizle borçlanılsa da genel sonuçlar değişmez", "Bu varsayım terk edilirse model tamamen geçersiz olur", "Borçlanma yalnız kurumsal yatırımcılara açıktır"],
      d: 2,
      a: "Devlet borçlanma senedi alarak risksiz faizden **borç vermek her zaman mümkündür**; risksiz faizden **borçlanmak** ise her zaman mümkün olmayabilir. Ama yatırımcıların **daha yüksek bir faizle borçlandığı varsayılsa da modelin genel sonuçları değişmez**.",
      k: "1009 resmi not s. 61"
    }
  ]
});
