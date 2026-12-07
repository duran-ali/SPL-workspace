SPL.gun("1009", 21, {
  okuma: `
## Bugünün haritası
Nitel rekabet analizinden **sayısal projeksiyonlara** geçiş: **finansal modellemenin** sırası ve tahmin ufku, **gelir projeksiyonu yöntemleri** (yukarıdan aşağıya, aşağıdan yukarıya, hibrit), maliyet ve marj modellemesi, işletme sermayesi ve yatırımlar, **yatırım sermayesi getirisi–AOSM** ilişkisi. Ardından şirket değerleme yaklaşımlarına giriş ve **maliyet (varlığa dayalı) yaklaşımı**.

1. Finansal modellemenin mantığı ve sırası
2. Gelir projeksiyonu yöntemleri
3. Maliyetler, enflasyon ve teknoloji
4. İşletme sermayesi, yatırımlar, sermaye getirisi
5. Şirket değerleme yaklaşımları
6. Maliyet yaklaşımı: defter, tasfiye ve net aktif değeri

---

## 1. Finansal modelleme
- Şirketin değeri gelecekteki nakit akışlarının bugünkü değeridir; hem İNA hem çarpan yöntemleri satış, marj, yatırım ve serbest nakit akımı **varsayımları** içerir. Sağlam değerleme geçmişin mekanik uzatılmasından değil, iyi kurgulanmış bir tahmin modelinden beslenir.
- Analist önce şirketi ve sektörü **nitel** inceler, sonra gelir ve giderleri yönlendiren etkenleri (hacim, fiyat, ürün karması, maliyet yapısı, sermaye ihtiyacı) tanımlayıp senaryolar kurar. Temel analiz, **nitel ve nicel** boyut birleşince gerçek anlamını kazanır.

> [!ezber] Reel sektör şirketlerinde tipik sıra: önce **gelir tablosu**, sonra **bilanço**, en son bu ikisinden türetilen **nakit akış tablosu**. (Bankalar ve sigorta şirketlerinde bilanço kalemlerinin değeri daha belirleyici olabilir.)
> **Açık tahmin ufku** genellikle **10 yıla kadar**; hızlı teknolojik değişimli sektörlerde **5 yıl** gibi kısa ufuklar, düzenlemeye tabi ve öngörülebilir altyapı/kamu hizmeti benzeri alanlarda 10 yıl. Ufkun ötesinde **terminal değer** kullanılır.

- **Satışa dayalı proforma model:** önce satışlar tahmin edilir; SMM, brüt marj, faaliyet giderleri, amortisman, faiz, vergi, işletme sermayesi ve yatırımlar **satışların yüzdesi** ya da verimlilik oranlarıyla bağlanır. Satış büyümesindeki değişikliğin net kâr, serbest nakit akımı, sermaye getirisi ve kaldıraç üzerindeki etkisi hızla görülür.

## 2. Gelir projeksiyonu
| Yöntem | Nasıl? | Artı | Eksi |
|---|---|---|---|
| **Yukarıdan aşağıya** | Toplam pazar büyüklüğü × büyüme → **pazar payı** ile şirket satışı | Makro ve sektör varsayımlarıyla **tutarlı**; olgun sektörlerde yaygın | **Operasyonel kapasiteyi** (mağaza sayısı, üretim sınırı) ikinci plana atma riski |
| **Aşağıdan yukarıya** | Ürün bazında adet × fiyat, mağaza/şube bazında satış, kapasite kullanımı | Operasyonel gerçekliği yansıtır, içsel veriyle beslenir | **Zaman alıcı**, çok varsayım; birimler arası **tutarsızlık** riski |
| **Hibrit** | İkisini birlikte kullanır; hesaplar birbirini kontrol eder | Pratikte en sağlıklı sonuç | — |

> [!bilgi] **ModaPark örneği:** hazır giyim pazarı yaklaşık 500 milyar TL, üç yıl boyunca yılda %18 büyüyecek; şirketin pazar payı %2,2'den %2,7'ye çıkacak. Yukarıdan aşağıya: 3. yıl satışı ≈ 500 × 1,18³ × 0,027 ≈ **22,2 milyar TL**.

- **Hacim–fiyat ayrıştırması:** satış = hacim × ortalama fiyat. Hacim; kapasite, talep ve rekabetçi konuma göre, **fiyat** ise fiyatlama gücünü belirleyen **beş rekabet gücüne** göre tahmin edilir. Yoğun ikame ve sert rekabette fiyat artışları **enflasyonun gerisinde** kalır; güçlü marka, yüksek giriş engeli ve sınırlı ikamede şirketler fiyatı **enflasyonun üzerinde** artırabilir.

## 3. Maliyetler, enflasyon ve teknoloji
- Şirketler maliyet yapısı hakkında gelirlerden **daha az ayrıntı** paylaşma eğilimindedir. Maliyetler sabit–değişken, doğrudan–dolaylı veya fonksiyonel (üretim, satış, genel yönetim, Ar-Ge) ayrımla modellenir. Genel yönetim giderleri çoğunlukla satışlardan **daha yavaş artan, kısmen sabit** bir yapı olarak ele alınır.
- **Emsal karşılaştırması** (brüt marj, SMM ve faaliyet gideri oranları) önemli bir kontrol mekanizmasıdır.
- **Yüksek enflasyonda** güçlü markalı, ikameye karşı korunaklı şirketler maliyet artışını fiyata **daha hızlı** yansıtır; rekabetin yoğun olduğu alanlarda fiyatlar maliyetleri geriden izler ve marjlar baskılanır. Deflasyona yakın dönemler **sabit maliyet yoğun** sektörlerde kârlılığı zayıflatabilir.
- Yeni teknoloji eski ürünü ikame ediyorsa, eski ürün satışlarının bir kısmının yeni ürüne **kayacağı** hesaba katılmalıdır.

## 4. İşletme sermayesi, yatırımlar, sermaye getirisi
- İşletme sermayesi oranları (alacak gün sayısı, stok devir hızı, borç gün sayısı) satış hacmi, tedarikçi ve alıcı gücü, rekabet yapısı ve kredi notuyla şekillenir. Tedarikçi gücü yüksek, alıcıların vade baskısı yaptığı sektörlerde **nakit akışı baskısı artar**.
- Yatırım harcamalarının (CAPEX) belirleyicileri: kapasite kullanımı, büyüme hedefleri, teknolojik yenileme. Projeksiyonlar serbest nakit akımına dönüştürülüp **AOSM** ile iskonto edilir.

> [!ezber] Uzun süre **AOSM'nin anlamlı ölçüde üzerinde yatırım sermayesi getirisi** üreten şirketler **sürdürülebilir rekabet avantajına** sahiptir (düşük maliyet liderliği, marka ve fiyatlama gücü, giriş engelleriyle korunan iş modeli).
> Giriş engeli zayıf, tedarikçi ve alıcıları güçlü, ikamesi bol sektörlerde ortalama sermaye getirisi uzun vadede **AOSM'ye yakınsar**. Modelde sermaye getirisinde açıklanamayan bir sıçrama varsa (ör. %10'dan %25'e) model beş güç analiziyle **uyumsuz** ve gerçekçi değildir.

## 5. Şirket değerleme yaklaşımları
Şirket değeri şirket finansmanı, **birleşme ve satın alma** ve **portföy yönetimi** açısından önemlidir. Üç yaklaşım: **maliyet (varlığa dayalı)**, **piyasa** ve **gelir**; bir ya da birkaçı birlikte kullanılır.

## 6. Maliyet (varlığa dayalı) yaklaşımı
Geçmiş gelirlerin gelecekte de elde edileceğinin garantisi yoktur; önemli olan **varlıkların değeridir**.

| Yöntem | Tanım ve notlar |
|---|---|
| **Defter değeri** | Bilançodaki net özkaynak. Muhasebe yöntemleri, tarihi maliyet, enflasyon, aktifleştirilmeyen marka/Ar-Ge, bilanço dışı yükümlülükler ve **hisse geri alımları** gerçek değeri yansıtmasını kısıtlar. Varlıkları piyasa değeriyle izlenen **finansal kuruluşlarda birincil öneme** sahiptir. |
| **Tasfiye değeri** | Faaliyet durursa varlıklar nakde çevrilip **tüm borçlar ödendikten sonra** kalan tutar; varlıkların **cari piyasa / ikinci el** değeri kullanılır. Piyasa değeri için **taban** kabul edilir; ama **düzenli** ve **zorunlu/acil** tasfiye arasında büyük fark olabilir. |
| **Net aktif değeri** (düzeltilmiş özsermaye) | Varlıkların cari piyasa değeri − borçların piyasa değeri. Uygulaması zor, genellikle bağımsız eksper görüşüne dayanır. |

> [!dikkat] **Defter değeri her zaman "en düşük değer" değildir.** Şirket sermaye maliyetinin altında ROE üretiyorsa (değer yok ediyorsa) piyasa fiyatı defter değerinin de altına inebilir (**PD/DD < 1**). Enflasyonist ekonomilerde **TMS 29** ile defter değeri yeniden anlamlı hâle getirilebilir.

> [!ezber] **Net aktif değeri** patent, know-how, insan sermayesi gibi maddi olmayan varlıkların yoğun olduğu **teknoloji şirketlerinde kullanılmaz**; **GYO'lar, holdingler (yatırım şirketleri)** ve **maden/orman gibi doğal kaynak şirketlerinde** temel yöntemdir.
> Maliyet yaklaşımı, işletmenin sürekliliği varsayımı altında **kârlı şirketler için teorik olarak en zayıf** yöntemlerdendir: varlıkların birlikte kullanımından doğan **sinerjiyi**, insan sermayesini, **büyüme fırsatlarını** ve görünmez rekabet avantajlarını dışlar. Daha uygun olduğu yerler: faaliyetini durduracak şirketler, varlıkları likit finans kurumları, varlık değeri operasyonel değerini aşmış yapılar.
`,
  sorular: [
    {
      s: "Reel sektörde faaliyet gösteren tipik bir şirketin finansal modellemesinde tabloların projekte edilme sırası nasıldır?",
      c: ["Nakit akış tablosu → bilanço → gelir tablosu", "Bilanço → gelir tablosu → nakit akış tablosu", "Bilanço → nakit akış tablosu → gelir tablosu", "Nakit akış tablosu → gelir tablosu → bilanço", "Gelir tablosu → bilanço → nakit akış tablosu"],
      d: 4,
      a: "Tipik sıra: önce **gelir tablosu** projekte edilir; satış ve marj varsayımları bilanço kalemlerini kurgulamaya imkân verdiği için ardından **bilanço**, en son bu ikisinden türetilen **nakit akış tablosu** oluşturulur.",
      k: "1009 resmi not s. 110"
    },
    {
      s: "Notlara göre finansal modellerdeki **açık tahmin ufku** için hangisi doğrudur?",
      c: ["Sektörden bağımsız olarak her modelde tam 3 yıl alınır", "Genellikle 10 yıla kadar; hızlı değişen sektörde daha kısa", "Öngörülebilir altyapı şirketlerinde en kısa ufuk seçilir", "Ufkun sonundaki nakit akımları sıfır kabul edilerek değer bulunur", "Terminal değer açık tahmin ufkunun ilk yılına eklenerek bulunur"],
      d: 1,
      a: "Açık tahmin ufku genellikle **10 yıla kadar** bir süredir; hızlı teknolojik değişime açık sektörlerde **beş yıllık** daha kısa ufuklar, öngörülebilir altyapı/kamu hizmeti benzeri alanlarda on yıl tercih edilir. Ufkun ötesinde **terminal değer** kullanılır.",
      k: "1009 resmi not s. 110"
    },
    {
      s: "Hazır giyim pazarı bugün **500 milyar TL**'dir ve önümüzdeki 3 yıl boyunca yılda **%18** büyüyecektir. Şirketin pazar payının 3. yılda **%2,7** olması bekleniyor. Yukarıdan aşağıya yaklaşımla 3. yıl satış tahmini yaklaşık kaçtır?",
      c: ["18,1 milyar TL", "13,5 milyar TL", "20,8 milyar TL", "15,9 milyar TL", "22,2 milyar TL"],
      d: 4,
      a: "3. yıl pazar = 500 × 1,18³ ≈ 821,5 milyar TL; satış = 821,5 × 0,027 ≈ **22,2 milyar TL**. Bileşik yerine basit büyüme (1 + 3 × 0,18) 20,8; mevcut %2,2 payı kullanmak 18,1; büyümeyi yok saymak 13,5 milyar TL verir.",
      k: "1009 resmi not s. 110-111"
    },
    {
      s: "Notlara göre **yukarıdan aşağıya** gelir projeksiyonu yaklaşımının dezavantajı nedir?",
      c: ["Çok sayıda alt kalem gerektirdiği için zaman alıcı olması", "Farklı birimlerin tahminleri arasında tutarsızlık riski", "Şirketin operasyonel kapasitesini ikinci plana atma riski", "Makro ve sektörel varsayımlarla uyumsuz olması", "Yalnızca içsel verilerle beslenmesi"],
      d: 2,
      a: "Yukarıdan aşağıya yaklaşım projeksiyonları makro ve sektör dinamikleriyle **tutarlı** kılar; dezavantajı şirketin **operasyonel kapasitesini, mağaza sayısını veya üretim sınırlarını** ikinci plana atma riskidir. Zaman alıcılık ve tutarsızlık riski **aşağıdan yukarıya** yaklaşımın eksileridir.",
      k: "1009 resmi not s. 111"
    },
    {
      s: "Hacim–fiyat ayrıştırmasında fiyat tahminleri için notlarda hangisi belirtilmiştir?",
      c: ["Fiyat artışları her sektörde enflasyon oranına eşit varsayılmalıdır", "Fiyat tahmini yalnızca kapasite kısıtları ve talep trendine göre yapılır", "Güçlü markada fiyat enflasyonun üzerinde artırılabilir", "Yoğun ikame olan sektörlerde fiyatlar enflasyonun üzerinde artar", "Fiyat ile hacim için tek bir ortak varsayım kullanılır"],
      d: 2,
      a: "Fiyat tahminleri sektörün fiyatlama gücünü belirleyen **beş rekabet gücü** çerçevesinde yapılır: yoğun ikame ve sert rekabette nominal fiyat artışları **enflasyonun gerisinde** kalırken, güçlü marka, yüksek giriş engeli ve sınırlı ikamede şirketler fiyatı **enflasyonun üzerinde** artırabilir. Hacim ve fiyat için **ayrı** varsayımlar yapılır.",
      k: "1009 resmi not s. 111"
    },
    {
      s: "Giriş engellerinin zayıf, alıcı ve tedarikçilerin güçlü, ikamelerin bol olduğu bir sektörde ortalama **yatırım sermayesi getirisi** uzun vadede nasıl seyreder?",
      c: ["AOSM'ye yakınsar", "AOSM'nin kalıcı olarak çok üstünde kalır", "Sürekli negatif olur", "Risksiz faizin altına iner ve orada sabitlenir", "Sektör büyüme hızına eşitlenir"],
      d: 0,
      a: "Bu tür sektörlerde ortalama yatırım sermayesi getirisi uzun vadede **AOSM'ye yakınsayabilir**. AOSM'nin uzun süre anlamlı ölçüde üzerinde getiri üretmek **sürdürülebilir rekabet avantajının** işaretidir.",
      k: "1009 resmi not s. 113"
    },
    {
      s: "Notlara göre bir hissenin piyasa fiyatı hangi durumda **defter değerinin altına (PD/DD < 1)** inebilir?",
      c: ["Şirket TMS 29 uyguladığında", "Şirket hisse geri alımı yaptığında", "Varlıklar piyasa değeriyle izlendiğinde", "ROE'si sermaye maliyetinin altında kaldığında", "Şirket bir finansal kuruluş olduğunda"],
      d: 3,
      a: "Genel kanının aksine defter değeri her zaman taban fiyat değildir: şirket yatırımlarından **sermaye maliyetinin altında getiri (ROE)** üretiyorsa, yani ekonomik anlamda değer yok ediyorsa piyasa fiyatı defter değerinin altına inebilir. TMS 29 ise enflasyonist ekonomide defter değerini yeniden anlamlı kılar.",
      k: "1009 resmi not s. 114"
    },
    {
      s: "**Net aktif değeri** yöntemi notlara göre en çok hangi şirketlerde kullanılır?",
      c: ["GYO'lar, holdingler ve doğal kaynak şirketleri", "Patent ve know-how yoğun teknoloji şirketleri", "Hızlı büyüyen ve henüz kâr etmeyen girişim şirketleri", "Temettü dağıtmayan, kârını yeniden yatıran büyüme şirketleri", "Sabit büyüme oranına sahip olgun sanayi şirketleri"],
      d: 0,
      a: "Net aktif değeri, varlıkların piyasa değerinin net ölçülebildiği **GYO'larda, holdinglerde (yatırım şirketlerinde)** ve **maden/orman gibi doğal kaynak şirketlerinde** temel yöntemdir. Maddi olmayan varlıkları yoğun **teknoloji şirketlerinde kullanılmaz**.",
      k: "1009 resmi not s. 115"
    }
  ]
});
