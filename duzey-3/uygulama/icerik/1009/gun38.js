SPL.gun("1009", 38, {
  okuma: `
## Bugünün haritası
Kursun son günü: **referans portföy (benchmark)**. Piyasa endeksinden farkı, iyi bir referansın **ilkeleri** (Bailey), performansın **piyasa + stil + aktif karar** olarak ayrıştırılması, **hatalı referansın** yarattığı yanılgı, **özelleştirilmiş** referanslar ve referansın **kalite testi**.

1. Referans portföy ve piyasa endeksi
2. Bailey'nin ilkeleri
3. Bileşen analizi: P = M + S + A
4. Stil endeksleri ve hatalı referans
5. Özelleştirilmiş referans portföy
6. Referans portföyün kalite standartları

---

## 1. Referans portföy ve piyasa endeksi
- **Referans portföy:** yatırım evrenindeki menkul kıymetlerin tek yerde toplanıp erişilebilir hale geldiği sepet. Performans ölçümü, menkul kıymet seçimi, aktif ve pasif stratejiler gibi kararlarda belirleyicidir.
- **Piyasa endeksi** bir piyasanın ya da varlık sınıfının **genel** performansını takip eder; **referans portföy** ise **belirli bir portföyün** performans takip aracıdır, yatırım profilini yansıtır ve risk-getiri tercihlerine göre tasarlanır. Endeks bu tercihleri yansıtıyorsa referans olarak kullanılabilir, yoksa hatalı değerlendirme çıkar.

> [!ezber] **Bazı hisse senedi endeksleri**
> | Endeks | Ülke | Tanım |
> |---|---|---|
> | BIST100 | Türkiye | orta ve büyük ölçekli |
> | S&P500 | ABD | büyük ölçekli |
> | Dow Jones | ABD | büyük ve köklü |
> | NASDAQ | ABD | teknoloji bazlı |
> | FTSE100 | Birleşik Krallık | büyük ölçekli |
> | DAX | Almanya | büyük ölçekli |
> | Russell 3000 | ABD | geniş tabanlı |
> | Nikkei 225 | Japonya | büyük ölçekli |
> | Hang Seng | Hong Kong | büyük ölçekli |
> | MSCI World | Küresel | küresel piyasalar |

- Endeksler **fiyat ağırlıklı**, **piyasa değeri ağırlıklı** ya da **eşit ağırlıklı** olabilir; veri sağlayıcılar, danışmanlık kurumları, aracı kurumlar yayımlar; stratejiye özel endeksler de geliştirilebilir.

## 2. Bailey'nin ilkeleri
> [!ezber] **İyi bir referans portföy (Jeffrey Bailey)**
> - **Açıklık:** hangi varlığın hangi ağırlıkta tutulduğu net görülür.
> - **Yatırım yapılabilirlik:** kolayca **taklit edilebilir**; içindeki hisseler yatırım yapılabilir niteliktedir.
> - **Ölçülebilirlik:** performansı zamanında ve düzenli aralıklarla ölçülebilir.
> - **Uygunluk:** yatırım stratejisini yansıtır, tutarlı bir varlık kümesi içerir.
> - **Önceden belirlenme:** değerlendirmeden **önce** oluşturulur; performans sonradan seçilen ölçütle değerlendirilmez.

## 3. Bileşen analizi: P = M + S + A
> [!ezber] **Bailey'nin bileşen analizi**
> P = B + (P − B) = B + **A** → A = P − B: **aktif yönetim kararı**
> P = M + (B − M) + A = **M + S + A** → S = B − M: **stil kararı**
> P: portföy, B: referans portföy, M: geniş tabanlı piyasa endeksi.
> Referans tamamen geniş piyasayı temsil ederse **S = 0**; portföy referansla birebir örtüşürse **A = 0**.

- **Örnek 9.13 (s. 233):** küçük ölçekli, büyüme odaklı aktif portföy %10,5; özel referansı %9,5; Russell 3000 %8 → **S = 9,5 − 8 = %1,5** (stil getiriyi %1,5 artırdı), **A = 10,5 − 9,5 = %1** (aktif karar referansı %1 geçti).

## 4. Stil endeksleri ve hatalı referans
- **Stil katkısı**, portföyün stilinin piyasa endeksinden ne kadar saptığını ölçer. Stiller: değer, büyüme, büyüklük, momentum, volatilite; ayrıca **coğrafya** ve **sektör**. Bir portföy birden fazla stil içerebilir (ör. büyük sermaye + değer).
- Hazır stil endeksleri: Russell 1000 Growth / Value, S&P 500 Growth / Value (**faktör**); S&P 500 Information Technology, MSCI World Energy (**sektör**); MSCI Emerging Markets, MSCI Pacific (**coğrafya**). Yatırım evreni S&P 500 olan büyüme odaklı bir portföy için **S&P 500 Growth** uygun göstergedir. Borsa İstanbul da **BIST30, BIST50** gibi büyüklük ve sektör endeksleri yayımlar.
- Referans **hatalı** kurgulanırsa özellikle **stil katkısı** doğru analiz edilemez.

> [!bilgi] Hatalı referans örneği (s. 234)
> BIST100'e yatırım yapan bir fon (P = %15), referans olarak BIST TÜM'ü (%14) kullanıyor; doğru referans BIST100 (%15,5).
> | Bileşen | Hatalı | Gerçek |
> |---|---|---|
> | Piyasa | %14 | %14 |
> | Stil | %0 | %1,5 |
> | Aktif | %1 | −%0,5 |
> Hatalı referansla fon %1'lik başarılı bir aktif karar vermiş gibi görünür; gerçekte doğru referansın **%0,5 gerisindedir** ve stil kararı görünmez olmuştur.

## 5. Özelleştirilmiş referans portföy (custom benchmark)
- Yöneticinin tercihlerine göre şekillendiği için hazır endekslerden **daha adil ve kesin** ölçüm potansiyeli taşır. **Dezavantajları:** oluşturulması ve sürdürülmesi **maliyetlidir**; yayımlanmadıkları için **şeffaflık** yetersiz kalabilir.
- Adımlar: (1) risk-getiri tercihleri ve stratejiyle **yatırım amaçlarının** netleştirilmesi; (2) amaçlarla uyumlu **menkul kıymet sepeti**; (3) varlık sınıfı bazında ve kendi içinde **ağırlıklandırma**; (4) gözden geçirme, düzeltme ve referansın oluşturulması; (5) düzenli **izleme ve yeniden dengeleme**.
- Referans portföyler bugün **risk yönetiminin** de parçasıdır (risk bütçelemesi, risk ölçümü).

## 6. Referans portföyün kalite standartları
> [!ezber] **Altı standart**
> 1. **Sistematik yanlılık:** stil katkısı ile aktif karar arasında anlamlı korelasyon. İyi referansta **ρ(A, S) = 0** beklenir (A = P − B, S = B − M).
> 2. **Aktif risk (takip hatası):** iyi referansta model hatası küçüktür; **P − B'nin oynaklığı P − M'ninkinden düşük** olur.
> 3. **Risk profili:** portföyün sistematik risk yapısı referansınkine benzemeli; risk **kalıcı olarak** referansın üstünde ya da altındaysa sistematik yanlılık vardır.
> 4. **Karşılama:** hem portföyde hem referansta bulunan varlıkların piyasa değeri ÷ portföyün toplam piyasa değeri. **Yüksek** karşılama güçlü ilişki demektir; zayıfsa referans anlamlı değildir.
> 5. **Değişim/devir:** referans düzenli izlenip dengelenmeli, ama **gereğinden fazla** değişim kaliteyi bozar.
> 6. **Pozitif aktif pozisyon:** iyi bir referansta yöneticiler aktif ağırlıkları **pozitif** tutma eğilimindedir; çok sayıda **negatif** aktif pozisyon, referansın anlamlı kurulmadığını gösterir (genellikle geniş tabanlı endeks alınınca ya da ilişkisiz kıymetler referansa girince).
`,
  sorular: [
    {
      s: "**Piyasa endeksi** ile **referans portföy** arasındaki fark notlara göre hangisidir?",
      c: ["Endeks piyasanın geneline, referans belirli bir portföye göre kurulur", "Referans portföy her zaman geniş tabanlı bir piyasa endeksinden oluşur", "Endeks yatırımcının profilini yansıtır, referans portföy ise yansıtmaz", "İkisi her durumda aynı kavramdır ve birbirinin yerine kullanılır", "Referans portföy yalnızca fiyat ağırlıklı hesaplanabilir"],
      d: 0,
      a: "**Piyasa endeksi** bir menkul kıymet piyasasının ya da varlık sınıfının **genel** performansını takip eder. **Referans portföy** ise **belirli bir portföyün** performans takip aracıdır; yatırım profilini yansıtır ve risk-getiri tercihlerine göre tasarlanır. Endeks bu tercihleri yansıtıyorsa referans olarak kullanılabilir.",
      k: "1009 resmi not s. 231"
    },
    {
      s: "Notlardaki hisse senedi endeksleri tablosunda **Russell 3000** endeksi nasıl tanımlanmıştır?",
      c: ["Teknoloji bazlı hisse senetleri", "Orta ve büyük ölçekli hisse senetleri", "Büyük ve köklü hisse senetleri", "Küresel piyasalar", "Geniş tabanlı"],
      d: 4,
      a: "Russell 3000 (ABD) **geniş tabanlı** bir endekstir; Örnek 9.13'te de geniş tabanlı piyasa endeksi (M) olarak kullanılır. NASDAQ teknoloji bazlı, BIST100 orta ve büyük ölçekli, Dow Jones büyük ve köklü hisseleri, MSCI World küresel piyasaları temsil eder.",
      k: "1009 resmi not s. 231"
    },
    {
      s: "Bailey'nin ilkelerinden hangisi referans portföyün **kolayca taklit edilebilmesini** ve içindeki hisselerin yatırım yapılabilir nitelikte olmasını ister?",
      c: ["Açıklık", "Ölçülebilirlik", "Yatırım yapılabilirlik", "Uygunluk", "Önceden belirlenme"],
      d: 2,
      a: "**Yatırım yapılabilirlik** ilkesi referansın kolayca taklit edilebilmesini ister. Açıklık varlıkların ve ağırlıklarının net görülmesi, ölçülebilirlik performansın düzenli ölçülmesi, uygunluk stratejinin yansıtılması, önceden belirlenme ise referansın değerlendirmeden önce oluşturulmasıdır.",
      k: "1009 resmi not s. 232"
    },
    {
      s: "Bir portföy **%12**, özel referans portföyü **%10**, geniş tabanlı piyasa endeksi **%11** getiri sağlamıştır. Bailey'nin P = M + S + A ayrıştırmasına göre **stil (S)** ve **aktif karar (A)** katkıları nedir?",
      c: ["S = −%1; A = +%2", "S = +%1; A = +%1", "S = +%2; A = −%1", "S = −%1; A = +%1", "S = +%1; A = +%2"],
      d: 0,
      a: "S = B − M = 10 − 11 = **−%1** (stil tercihi getiriyi azaltmış); A = P − B = 12 − 10 = **+%2** (aktif karar referansı geçmiş). Kontrol: M + S + A = 11 − 1 + 2 = %12 = P.",
      k: "1009 resmi not s. 232-233"
    },
    {
      s: "Doğru referansı **BIST100** olan bir fon %18 getiri sağlamıştır; aynı dönemde BIST100 **%19**, BIST TÜM **%16** getirmiştir. Fon referans olarak yanlışlıkla **BIST TÜM**'ü kullanırsa ne olur?",
      c: ["Stil katkısı %3 artar, aktif karar ise hiç değişmeden kalır", "Aktif karar −%1 olarak doğru görünür", "Hata yalnızca piyasa bileşenini etkiler", "Aktif karar +%2 görünür; gerçekte −%1'dir", "Hatalı referans performansı her zaman olduğundan düşük gösterir"],
      d: 3,
      a: "Doğru ayrıştırma: M = %16, S = 19 − 16 = %3, A = 18 − 19 = **−%1**. BIST TÜM referans alınınca S = 0 olur ve A = 18 − 16 = **+%2** görünür: fon başarılı bir aktif karar vermiş gibi algılanır, oysa doğru referansın gerisindedir. Hatalı referans en çok **stil katkısını** bozar.",
      k: "1009 resmi not s. 234"
    },
    {
      s: "Notlara göre **özelleştirilmiş referans portföylerin** en önemli dezavantajı nedir?",
      c: ["Yatırım amaçlarını yansıtamamaları", "Hazır endekslere göre daha az adil ve kesin ölçüm yapmaları", "Oluşturma ve sürdürme maliyetlerinin yüksek olması", "Risk yönetiminde hiç kullanılamamaları", "Yeniden dengelemeye hiç ihtiyaç duymamaları"],
      d: 2,
      a: "Özelleştirilmiş referanslar yöneticinin tercihlerine göre şekillendiği için hazır endekslerden **daha adil ve kesin** ölçüm potansiyeli taşır. En önemli dezavantajları oluşturulması ve sürdürülmesinin **maliyetli** olmasıdır; ayrıca yayımlanmadıkları için **şeffaflık** yetersiz kalabilir. Düzenli izleme ve yeniden dengeleme gerekir.",
      k: "1009 resmi not s. 234-235"
    },
    {
      s: "Referans portföyün kalite testinde **sistematik yanlılık** yoksa ne beklenir?",
      c: ["Aktif kararın her dönem pozitif olması", "Stil katkısının her zaman sıfır olması", "Portföy ile referans portföyün getirilerinin her dönem birebir aynı olması", "Karşılama oranının sıfır olması", "Stil katkısı ile aktif karar arasında korelasyon olmaması"],
      d: 4,
      a: "Sistematik yanlılık, **stil katkısı (S = B − M)** ile **aktif karar (A = P − B)** arasında anlamlı korelasyon olmasıdır. Doğru kurulmuş referansta bu korelasyonun istatistiksel olarak sıfırdan farklı olmaması, yani **ρ(A, S) = 0** beklenir.",
      k: "1009 resmi not s. 235"
    },
    {
      s: "Notlardaki kalite standartlarına göre **iyi kurulmuş** bir referans portföyde aşağıdakilerden hangisi beklenir?",
      c: ["P − B oynaklığının P − M oynaklığından düşük olması", "Portföyde çok sayıda negatif aktif pozisyon bulunması", "Karşılama oranının düşük olması", "Referansın sık sık ve gereğinden fazla değiştirilmesi", "Portföy riskinin kalıcı olarak referans portföyün üzerinde kalması"],
      d: 0,
      a: "İyi referansta model hatası küçüktür: **P − B'nin oynaklığı P − M'ninkinden düşüktür**. Çok sayıda negatif aktif pozisyon, düşük karşılama oranı, gereğinden fazla değişim ve riskin kalıcı olarak referansın üstünde ya da altında olması, referansın **iyi kurulmadığının** işaretleridir.",
      k: "1009 resmi not s. 235-236"
    }
  ]
});
