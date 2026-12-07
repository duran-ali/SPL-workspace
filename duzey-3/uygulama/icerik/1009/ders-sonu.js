SPL.dersSonu("1009", {
  sorular: [
    {
      s: "Bir ofisin **önümüzdeki yıl** net kira geliri **250.000 TL**'dir. Kiranın her yıl **%6** artacağı ve yatırımcının **%16** getiri istediği varsayılırsa, büyüyen perpetüite yaklaşımıyla ofisin bugünkü değeri kaç TL'dir?",
      c: ["1.136.364", "1.562.500", "2.500.000", "2.650.000", "4.166.667"],
      d: 2,
      a: "BD = A₁ / (r − g) = 250.000 / (0,16 − 0,06) = 250.000 / 0,10 = **2.500.000 TL**. 1.562.500 büyümeyi yok sayan düz perpetüite (250.000 / 0,16), 2.650.000 kirayı bir kez daha büyütmek (265.000 / 0,10), 1.136.364 paydada r + g kullanmak, 4.166.667 ise yalnızca g'ye bölmektir. Formül r > g olmasını gerektirir.",
      k: "1009 resmi not s. 14"
    },
    {
      s: "Bir yatırımcı bugün **35.000 TL**'yi yıllık bileşik **%20** faizle **10 yıl** değerlendirirse 10. yıl sonunda yaklaşık kaç TL'ye ulaşır?",
      c: ["70.000", "105.000", "180.592", "216.711", "420.000"],
      d: 3,
      a: "GD = 35.000 × 1,20¹⁰ = 35.000 × 6,1917 ≈ **216.711 TL**. 105.000 basit faizle (35.000 × 3), 70.000 yalnızca basit faiz geliriyle, 180.592 dokuz yıllık bileşikle, 420.000 ise 35.000 × 1,2 × 10 gibi hatalı bir çarpımla bulunur.",
      k: "1009 resmi not s. 6"
    },
    {
      s: "Notlara göre **sürekli bileşik faiz** özellikle hangi alanda kullanılır?",
      c: ["Opsiyon ve türev araç fiyatlamasında", "Vadeli mevduat faizinin müşteriye ilanında", "Basit faizli hazine bonosu ihalelerinde", "Kredi kartı asgari ödeme tutarının hesabında", "Konut kira artış oranlarının belirlenmesinde"],
      d: 0,
      a: "Bileşik dönem sayısı sonsuza giderken ulaşılan sürekli bileşik faiz, notlarda özellikle **opsiyon fiyatlaması** gibi türev araçlara ilişkin hesaplamalarda kullanılan bir yaklaşım olarak anılır.",
      k: "1009 resmi not s. 5"
    },
    {
      s: "Notlara göre menkul kıymet gelirlerinin vergilendirilmesi için hangisi doğrudur?",
      c: ["Kâr payı geliri her ülkede faiz gelirinden daha yüksek bir oranla vergilendirilir", "Sermaye kazancı hiçbir ülkede vergilendirilmez, yalnızca faiz geliri vergilendirilir", "Faiz geliri normal gelir gibi; kâr payı bazen düşük oranla ya da hiç vergilendirilmez", "Vergi yalnızca reel getiriyi etkiler; nominal getiri vergiden hiç etkilenmez", "Tüm gelir türleri aynı oranla vergilendirildiği için vergi getiriyi değiştirmez"],
      d: 2,
      a: "Birçok ülkede **faiz geliri** normal gelir gibi vergilendirilir. **Kâr payı** bazı ülkelerde normal gelir gibi, bazılarında **daha düşük oranla** vergilendirilir; bazı ülkelerde yatırımcı türüne göre **hiç vergi alınmaz**. Vergi sonrası getiri r_vs = r_vö × (1 − t).",
      k: "1009 resmi not s. 25"
    },
    {
      s: "Notlardaki bilgi kutusuna göre varlıklar arasındaki korelasyonun **uzun dönem ortalamasına dönüş (mean reversion)** eğilimi ne anlama gelir?",
      c: ["Korelasyon bir kez yükselince uzun dönem boyunca kalıcı olarak yüksek kalır", "Korelasyon ortalamanın çok üstüne çıkınca zamanla azalır, altına inince artar", "Korelasyon zaman içinde her durumda sıfıra yakınsar ve orada sabitlenir", "Statik korelasyon şoklara dinamik korelasyondan daha hızlı tepki verir", "Kriz dönemlerinde korelasyon düşer, sakin dönemlerde ise yükselir"],
      d: 1,
      a: "Çalışmalara göre korelasyon güçlü biçimde **uzun dönem ortalamasına döner**: şoklarla ortalamanın çok üzerine çıktığında zamanla azalır, sakin dönemlerde altına indiğinde yeniden artar. Ayrıca **dinamik** korelasyon şoklara statik korelasyondan daha hızlı tepki verir.",
      k: "1009 resmi not s. 33"
    },
    {
      s: "Getiri dağılımındaki **basıklık (şişkin kuyruklar)** etkisini değerlendirmek için yatırımcıların başvurduğu istatistiksel teknik notlarda hangisidir?",
      c: ["Semivaryans", "Korelasyon katsayısı", "Geometrik ortalama", "Riske maruz değer", "Karakteristik doğru"],
      d: 3,
      a: "Basıklık, olağandışı olayların normal dağılımın varsaydığından çok daha sık gerçekleşmesidir; uç getiriler riski artırır. Yatırımcılar bu etkiyi **riske maruz değer (value at risk)** gibi tekniklerle değerlendirmeye çalışır.",
      k: "1009 resmi not s. 37"
    },
    {
      s: "Notlara göre **riske kayıtsız** ve **riskten hoşlanan** yatırımcıların kayıtsızlık eğrileri nasıldır?",
      c: ["Riske kayıtsız: pozitif eğimli; riskten hoşlanan: risk eksenine paralel", "İkisi de pozitif eğimlidir", "İkisi de risk eksenine diktir", "Riske kayıtsız: negatif eğimli; riskten hoşlanan: pozitif eğimli", "Riske kayıtsız: risk eksenine paralel; riskten hoşlanan: negatif eğimli"],
      d: 4,
      a: "Riske kayıtsız yatırımcı yalnız beklenen getiriye baktığı için eğrileri **risk eksenine paraleldir**; riskten hoşlanan yatırımcı riskten fayda sağladığı için eğrileri **negatif eğimlidir**. Riskten kaçınan yatırımcının eğrileri ise pozitif eğimlidir.",
      k: "1009 resmi not s. 41"
    },
    {
      s: "Notlara göre Markowitz'in Ortalama-Varyans Modeli'ne yöneltilen **varsayımlara ilişkin** eleştirilerden biri **değildir**?",
      c: ["Getirilerin normal dağıldığı varsayımı", "Tüm yatırımcıların aynı tek dönemlik yatırım ufkuna sahip olduğu varsayımı", "Varsayılan akılcı birey tipinin gerçek hayattaki geçerliliği", "Yatırımcıların yalnızca riskli varlıklara yatırım yaptığı varsayımı", "Modelin varlıkların beklenen getirilerini hiç kullanmaması"],
      d: 4,
      a: "Varsayımlara ilişkin eleştiriler: getirilerin **normal dağılması**, **tek dönemlik** yatırım ufku, **akılcı birey** tipi ve (Tobin'in eleştirisi) yalnızca **riskli varlıklara** yatırım yapılması. Model beklenen getirileri zaten kullanır; ikinci grup eleştiriler ise tahmin ve hesaplama yüküyle ilgilidir.",
      k: "1009 resmi not s. 48"
    },
    {
      s: "Piyasadaki finansal varlıklardan oluşturulabilecek **tüm portföylerin** oluşturduğu kümeye notlarda ne ad verilir?",
      c: ["Fırsat kümesi", "Etkin sınır", "Varlık bileşim doğrusu", "Sermaye pazarı doğrusu", "Kayıtsızlık eğrisi"],
      d: 0,
      a: "Tüm olası portföyler yatırımcının **fırsat kümesini** oluşturur. Bu kümeden aynı riskte daha yüksek getiri ya da aynı getiride daha düşük risk sunan portföyler **etkin** portföylerdir ve **etkin sınırı** oluşturur.",
      k: "1009 resmi not s. 44"
    },
    {
      s: "FVFM'ye göre bir riskli varlık yatırımcıların optimal portföyünde **yer almasaydı** ne olurdu?",
      c: ["Varlık işlem görmeyi bırakır ve piyasadan kalıcı olarak çıkardı", "Talep görmediği için fiyatı, cazip hale gelene kadar düşerdi", "Betası kendiliğinden sıfıra iner ve risksiz varlık olurdu", "Pazar portföyündeki ağırlığı diğer varlıklara eşit dağıtılırdı", "Fiyatı değişmez, yalnızca beklenen getirisi düşük kalırdı"],
      d: 1,
      a: "Pazar portföyünün piyasadaki **tek bir riskli varlığı bile dışlaması** düşünülemez: optimal portföyde yer almayan varlığa talep olmayacağı için fiyatı, yatırımcılar için **cazip** hale gelene kadar **düşer**. Bu fiyat düzeltme mekanizması tüm riskli varlıkların optimal portföyde yer almasını zorunlu kılar.",
      k: "1009 resmi not s. 64"
    },
    {
      s: "Notlara göre **gerçek dünyada çok az yatırımcının** pazar portföyüne yatırım yapması FVFM için ne anlama gelir?",
      c: ["FVFM pratik açıdan önemsizleşir, çünkü kimse pazar portföyünü tutmaz", "Beta yerine hisselerin toplam standart sapması kullanılmalıdır", "Model geçersiz sayılır ve değerlemede tamamen terk edilmelidir", "Model yalnızca devlet tahvillerinin fiyatlanmasında geçerli olur", "Kullanışlı kalır; iyi çeşitlendirilmiş portföyde kalan risk sistematiktir"],
      d: 4,
      a: "Çok az yatırımcının pazar portföyünü tutması FVFM'yi **önemsiz veya kullanışsız** yapmaz: iyi çeşitlendirilmiş portföylerde sistematik olmayan risk neredeyse tamamen ortadan kalkar ve kalan tek risk **sistematik (pazar) risktir**; bu portföyler pazarla yüksek korelasyonludur, beta kullanışlı kalır.",
      k: "1009 resmi not s. 68"
    },
    {
      s: "Notlardaki karakteristik doğru tahminlerinde KENT hissesinin R² değeri **0,0119** çıkmıştır. Bu ne anlama gelir?",
      c: ["Getiri değişkenliğinin çok küçük bir kısmı BIST100 ile açıklanır", "KENT'in betası 1'e çok yakındır ve pazarla birlikte hareket eder", "KENT'in getirisinin %98,81'i pazar riskinden kaynaklanır", "KENT negatif betalı, pazarın tersine hareket eden bir hissedir", "KENT'in alfası istatistiksel olarak anlamlı ve pozitiftir"],
      d: 0,
      a: "R², hisse getirisindeki değişkenliğin pazar endeksiyle açıklanan payıdır. 0,0119, KENT getirilerinin **ancak çok küçük bir kısmının** BIST100 ile açıklanabildiğini, yani pazarla ilişkinin çok zayıf olduğunu gösterir (notlarda GARAN'da R² ≈ 0,87, THYAO'da ≈ 0,41).",
      k: "1009 resmi not s. 74-75"
    },
    {
      s: "Notlara göre **çok faktörlü modeller** neden tek başına bir varlık fiyatlama teorisi sayılmaz?",
      c: ["Makro faktörleri hiç içermeyip yalnız şirket verisi kullandıkları için", "Ampiriktirler; beklenen getirinin nasıl oluştuğunu açıklamazlar", "Yalnızca tek bir faktörle çalışıp hata terimi içermedikleri için", "Arbitraj fırsatlarının sürekli var olduğunu varsaydıkları için", "Getirilerin normal dağıldığını varsayıp beta kullanmadıkları için"],
      d: 1,
      a: "Çok faktörlü modeller getirileri açıklayan makro faktörleri içeren **ampirik** modellerdir; bir anlamda **ateoriktirler**. Menkul kıymetlerin **beklenen getirisinin (E(rᵢ)) nasıl belirlendiği** sorusu cevapsız kalır. Bu boşluğu denge fiyatlarını açıklayan bir teori, yani AFT doldurur.",
      k: "1009 resmi not s. 81"
    },
    {
      s: "Fama ve French'e göre **değer primi** (yüksek defter/piyasa değerli hisselerin fazladan getirisi) neyin karşılığıdır?",
      c: ["Yatırımcıların davranışsal yanılsamalarının ve aşırı tepkisinin", "Küçük şirketlere tanınan vergi avantajlarının bir yansımasının", "Finansal sıkıntı riskini üstlenmenin rasyonel tazminatının", "Yalnızca veri madenciliğiyle bulunan tesadüfi bir kalıbın", "Yüksek temettü verimine uygulanan düşük vergi oranının"],
      d: 2,
      a: "Yüksek defter/piyasa oranı, şirketin **finansal sıkıntı** yaşama olasılığının yüksek olduğunu gösterir; Fama ve French'e göre değer primi bu riski üstlenenlere piyasanın ödediği **rasyonel risk tazminatıdır**. Notlar faktörlerin geçmiş veriye dayanması nedeniyle **veri madenciliği** eleştirisine de değinir.",
      k: "1009 resmi not s. 92"
    },
    {
      s: "Notlara göre ekonomik döngünün **en uzun** evresi hangisidir ve bu evre nasıl ayrılır?",
      c: ["Resesyon; derin ve sığ resesyon", "Daralma; erken ve geç daralma", "Toparlanma; hızlı ve yavaş toparlanma", "Genişleme; erken ve geç genişleme", "Tepe noktası; çift ve tekli tepe"],
      d: 3,
      a: "**Genişleme** uzun bir evre olduğu için kendi içinde **erken** ve **geç genişleme** olarak ikiye ayrılır. Geç genişlemede enflasyon belirginleşir ve parasal sıkılaşma başlar; bu evre dengeli bir yavaşlamaya yöneldiği için yumuşak iniş dönemi olarak da anılır.",
      k: "1009 resmi not s. 99"
    },
    {
      s: "Notlara göre şirket değerlemesinde kullanılan **üç temel yaklaşım** hangileridir?",
      c: ["Maliyet (varlığa dayalı), piyasa ve gelir yaklaşımları", "Temel, teknik ve davranışsal yaklaşımlar", "Yukarıdan aşağıya, aşağıdan yukarıya ve hibrit yaklaşımlar", "Mutlak, göreceli ve faktör bazlı yaklaşımlar", "Nominal, reel ve vergi sonrası yaklaşımlar"],
      d: 0,
      a: "Değerleme yöntemleri **maliyet (varlığa dayalı)**, **piyasa** ve **gelir** yaklaşımlarına göre oluşturulur; şirket değeri bunlardan biri ya da birkaçıyla belirlenir. Maliyet yaklaşımında defter değeri, tasfiye değeri ve net aktif değeri; gelir yaklaşımında indirgenmiş kâr payları ve nakit akımları kullanılır.",
      k: "1009 resmi not s. 114-115"
    },
    {
      s: "Notlara göre İNA değerlemesinde **uç değer**, şirketin toplam bugünkü değerinin genellikle ne kadarını oluşturur?",
      c: ["%5-%10 kadarını", "Bazen %40, bazen %80'e varan oranlarını", "Her zaman tam yarısını", "En fazla %20'sini", "Hiçbir zaman %30'unu aşmayan bir kısmını"],
      d: 1,
      a: "Uç değer genellikle toplam bugünkü değerin **büyük bir kısmını** (bazen %40, bazen %80'e varan oranlarda) oluşturur. Bu yüzden varsayımlardaki küçük değişiklikler değeri çok etkiler ve uç değer en çok **manipülasyona açık** kalemdir.",
      k: "1009 resmi not s. 130"
    },
    {
      s: "Elliott dalga teorisinde dalgalar kaç **dereceye** ayrılır ve en büyük derece hangisidir?",
      c: ["5 derece; primary", "3 derece; cycle", "9 derece; subminuette", "7 derece; supercycle", "9 derece; grand supercycle"],
      d: 4,
      a: "Elliott toplam **9 dereceden** söz eder: grand supercycle, supercycle, cycle, primary, intermediate, minor, minute, minuette, subminuette. En büyüğü **grand supercycle**, en küçüğü subminuette'tir; dakikalık grafiklerden yüzyıllık grafiklere kadar sınıflandırılabilir.",
      k: "1009 resmi not s. 144"
    },
    {
      s: "Fiyat formasyondan kurtulduğunda görülen **kaçış boşluğu** için notlarda hangisi belirtilmiştir?",
      c: ["İşlem miktarı dar hisselerde görülür ve genellikle önemsizdir", "Ralli sonunda görülür ve rallinin bittiğine işaret eder", "Ardından işlem miktarı artmazsa kapanma ihtimali artar", "Fiyatın gideceği toplam mesafenin yarısını gösterir", "Yalnızca düşüş trendlerinde, formasyon sonrası görülür"],
      d: 2,
      a: "Kaçış boşluğu genelde **artan işlem miktarıyla** görülür; trend bir boşlukla kırılıyorsa hızlı hareket beklenir. Boşluktan sonra işlem miktarında **artış görülmezse** boşluğun **kapanma ihtimali artar**. Dar hacimli hisselerdeki boşluk olağan, ralli sonundaki tükeniş, ralli ortasındaki ölçüm boşluğudur.",
      k: "1009 resmi not s. 159"
    },
    {
      s: "Notlardaki **menkul kıymet** tanımında aşağıdaki özelliklerden hangisi **yer almaz**?",
      c: ["Ortaklık veya alacaklılık hakkı sağlaması", "Misli nitelikte olması", "Seri halinde çıkarılması", "Getirisinin devletçe garanti edilmesi", "İtibari değerinin olması"],
      d: 3,
      a: "Menkul kıymet: ortaklık veya alacaklılık sağlayan, belli bir tutarı temsil eden, yatırım aracı olarak kullanılan, dönemsel gelir getiren, **misli** nitelikte, **seri** halinde çıkarılan, **itibari değeri** olan kıymetli evraktır. Getirinin devlet garantisi tanımda yoktur.",
      k: "1009 resmi not s. 161"
    },
    {
      s: "Notlara göre tahvil yatırımında **vade riskinin** kaynağı nedir?",
      c: ["İhraççının kupon ve anapara ödemelerini aksatma ihtimali", "Vade uzadıkça artan belirsizlik ve likiditeden vazgeçme bedeli", "Tahvilin ihraççı tarafından vadeden önce itfa edilmesi", "Alış ve satış fiyatları arasındaki farkın piyasada açılması", "Enflasyonun beklenenden yüksek gerçekleşip reel getiriyi aşındırması"],
      d: 1,
      a: "Gelecek belirsizdir ve **vade uzadıkça belirsizlik artar**; yatırımcı **likiditeden vazgeçme bedeli** olarak uzun vadeli tahvillerde daha yüksek faiz ister. Kupon aksaması ödenmeme riski, vadeden önce itfa call riski, alış-satış farkı likidite riskidir.",
      k: "1009 resmi not s. 162"
    },
    {
      s: "Notlara göre **bankaların** ve **şirketlerin** kısa vadeli nakit ihtiyaçları için çıkardıkları bonolara ne ad verilir?",
      c: ["Hazine bonosu ve banka bonosu", "Finansman bonosu ve hazine bonosu", "Banka bonosu ve finansman bonosu", "Varlığa dayalı menkul kıymet ve tahvil", "Kira sertifikası ve banka bonosu"],
      d: 2,
      a: "Devletin çıkardığı bonoya **hazine bonosu**, bankalarınkine **banka bonosu**, şirketlerinkine **finansman bonosu** denir. Vadeleri bir yıldan kısadır; temel mantık aynı olduğu için değerlemeleri de aynı yapılır.",
      k: "1009 resmi not s. 197-198"
    },
    {
      s: "Notlara göre uygulamada **Sharpe ve Sortino** ölçütleri için genellikle kabul edilebilir sayılan düzey nedir ve bu eşik yeterli midir?",
      c: ["0,10; tek başına yeterlidir", "0,50; endeksle karşılaştırma gerekmez", "2,00; bu düzey aşılamazsa fonun kapatılması gerekir", "Eşik tanımlanamaz; ölçütler yalnızca fonları sıralamaya yarar", "1,00; ama referansla karşılaştırma da gerekir"],
      d: 4,
      a: "Sharpe ve Sortino için uygulamada **1,00** düzeyi genellikle kabul edilebilir sayılır. Ancak eşik değerler tek başına kesin ve yeterli bir değerlendirme sunmaz; daha sağlıklı analiz uygun bir **referans portföy veya endeksle** karşılaştırmaya dayanır.",
      k: "1009 resmi not s. 219"
    },
    {
      s: "**Değerlendirme ölçütü (appraisal ratio)** literatürde başka hangi adla anılır?",
      c: ["Treynor-Black ölçütü", "Modigliani ölçütü", "Sortino ölçütü", "Jensen ölçütü", "Bailey ölçütü"],
      d: 0,
      a: "Alfanın hata teriminin standart sapmasına oranı olan değerlendirme ölçütü 1973'te **Treynor ve Black** tarafından tanıtıldığı için **Treynor-Black ölçütü** olarak da anılır. Jensen ölçütü alfanın kendisi, Modigliani ölçütü M²'dir.",
      k: "1009 resmi not s. 208"
    },
    {
      s: "Notlara göre sektör uygulamalarında **aktif risk** ve **aktif pay** için hangi düzeyler **yüksek** kabul edilir?",
      c: ["Aktif risk %2, aktif pay %30 ve üzeri", "Aktif risk %10, aktif pay %50 ve üzeri", "Aktif risk %7, aktif pay %70 ve üzeri", "Aktif risk %15, aktif pay %90 ve üzeri", "Aktif risk %1, aktif pay %10 ve üzeri"],
      d: 2,
      a: "Standart bir eşik olmasa da sektör uygulamalarında genelde **aktif risk %7 ve üzeri**, **aktif pay %70 ve üzeri** yüksek kabul edilir. Örneğin aktif riski %8,5 olan portföy referanstan önemli ölçüde ayrışmış sayılır.",
      k: "1009 resmi not s. 229"
    }
  ]
});
