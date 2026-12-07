SPL.deneme("1009", {
  sorular: [
    {
      s: "1.000 TL yıllık nominal **%20** faizle, faiz **6 ayda bir** bileşiklenerek **1 yıl** değerlendiriliyor. Yıl sonunda ulaşılan tutar kaç TL'dir?",
      c: ["1.200,00", "1.210,00", "1.215,51", "1.221,40", "1.440,00"],
      d: 1,
      a: "Altı aylık faiz %10, dönem sayısı 2: 1.000 × 1,10² = **1.210 TL**. 1.200 basit (yıllık tek dönem), 1.215,51 çeyreklik (1,05⁴), 1.221,40 sürekli bileşik (e^0,2), 1.440 ise iki yıllık %20 bileşik tutardır. Yılda bir kez bileşiklemeye göre fark 10 TL'dir.",
      k: "1009 resmi not s. 4"
    },
    {
      s: "Vadesi olmayan ve sahibine **sonsuza kadar** sabit faiz ödeyen **consol** tahvilleri hangi nakit akışı türüne örnektir?",
      c: ["Perpetüite", "Dönem başı anüite", "Büyüyen anüite", "Kuponsuz tahvil", "Dönem sonu anüite"],
      d: 0,
      a: "Ödemelerin sonsuza kadar sürdüğü eşit nakit akışlarına **perpetüite** denir; notlar consol tahvillerini örnek verir. Anüitede ödeme sayısı (n) sınırlıdır; perpetüitede n sonsuzdur ve bugünkü değer BD = A / r ile bulunur.",
      k: "1009 resmi not s. 13"
    },
    {
      s: "**5 yıl** boyunca **her yıl sonunda** eşit tutarın yatırıldığı bir anüitede, 5. yıl sonundaki birikim hesaplanırken **ilk** yatırım kaç yıl faiz kazanır?",
      c: ["1 yıl", "3 yıl", "4 yıl", "5 yıl", "6 yıl"],
      d: 2,
      a: "Dönem sonu anüitede ilk ödeme 1. yılın sonunda yapılır; 5. yıl sonuna kadar **4 yıl** faiz kazanır. Son ödeme ise 5. yıl sonunda yapıldığı için hiç faiz kazanmaz. 5 yıl, ödemelerin dönem başında yapıldığı (dönem başı anüite) durumda geçerli olurdu.",
      k: "1009 resmi not s. 9"
    },
    {
      s: "Notlara göre **yatırım** nasıl tanımlanır?",
      c: ["Tasarrufların tamamının nakit olarak kasada elde tutulması", "Borç alınarak bugünkü tüketimin ve harcamaların artırılması", "Yalnızca makine ve bina gibi reel varlıkların satın alınması", "Gelecekte daha fazla tüketmek için cari tüketimin ertelenmesi", "Gelirin tamamının harcanması"],
      d: 3,
      a: "Yatırım, gelecekte **daha fazla tüketim** yapabilmek için **cari tüketimden** (tasarrufların cari kullanımından) belli bir süre vazgeçilmesi, yani tüketimin ertelenmesidir. Bu ertelemenin ödülü faizdir.",
      k: "1009 resmi not s. 1"
    },
    {
      s: "**20 günlük** getirisi **%0,8** olan bir yatırımın yıllıklandırılmış getirisi (365 gün esası, bileşik) yaklaşık kaçtır?",
      c: ["%9,60", "%14,60", "%15,65", "%16,00", "%18,25"],
      d: 2,
      a: "c = 365 / 20 = 18,25 dönem: (1,008)^18,25 − 1 ≈ **%15,65**. %14,60 bileşiklemesiz (0,8 × 18,25), %9,60 ayda bir gibi 12 ile çarpma, %16,00 0,8 × 20, %18,25 ise dönem sayısının kendisidir.",
      k: "1009 resmi not s. 23"
    },
    {
      s: "Notlara göre **1950'li yıllara kadar** portföy çeşitlendirmesinin iyiliği neyle ölçülürdü?",
      c: ["Varlıklar arasındaki korelasyonla", "Portföyün beta katsayısıyla", "Getirilerin standart sapmasıyla", "Varlıkların kovaryans matrisiyle", "Varlık çeşidinin sayısıyla"],
      d: 4,
      a: "1950'lere kadar riskin net bir ifadesi yoktu; risk, portföydeki varlık çeşidi artırılarak azaltılabilen bir kavram sayılırdı. Çeşitlendirmenin ölçütü **varlık sayısıydı**: sayı arttıkça riskin kendiliğinden ortadan kalkacağı düşünülürdü. Korelasyon ve kovaryansa dayalı yaklaşım Markowitz'le gelmiştir.",
      k: "1009 resmi not s. 37"
    },
    {
      s: "Notlara göre **risk** kelimesinin Latince kökeni neyi ifade eder?",
      c: ["Yalnızca zarar etme ve kaybetme olasılığını", "Şans ya da tesadüfü (iyi ve kötü anlamda)", "Getirilerin ortalamadan standart sapmasını", "Borcun vadesinde geri ödenmeme ihtimalini", "Fiyatın önceden tahmin edilebilir değişimini"],
      d: 1,
      a: "Latince kökenine bakıldığında risk **şans ya da tesadüf** anlamına gelir ve **hem iyi hem kötü** anlamda kullanılır. Günlük dilde yalnız olumsuz sonuç akla gelse de finansta risk, gerçekleşen getirinin beklenenden her iki yönde sapma olasılığıdır.",
      k: "1009 resmi not s. 28"
    },
    {
      s: "Yıllık getirisi **%20** olan bir yatırımın **haftalık** getirisi (yılda 52 hafta, bileşik) yaklaşık kaçtır?",
      c: ["%0,3512", "%0,3846", "%0,5000", "%1,5309", "%1,6667"],
      d: 0,
      a: "Haftalık getiri = (1,20)^(1/52) − 1 ≈ **%0,3512**. %0,3846 bileşiklemeyi yok sayan 20 / 52, %1,5309 aylık bileşik karşılık (1,20^(1/12) − 1), %1,6667 ise 20 / 12'dir.",
      k: "1009 resmi not s. 23"
    },
    {
      s: "Bir hissenin üç yıllık getirileri sırasıyla **−%45, %32 ve %28**'dir. Yılın başında bu hisseye yatırılan **100 TL** üç yıl sonunda yaklaşık kaç TL olur?",
      c: ["55,00", "92,93", "105,00", "115,00", "115,76"],
      d: 1,
      a: "100 × 0,55 × 1,32 × 1,28 ≈ **92,93 TL**. Aritmetik ortalama getiri %5 olduğu halde yatırımcı para kaybetmiştir; aritmetik ortalamayla bileşiklenen 115,76 TL (100 × 1,05³) gerçeği abartır. Geometrik ortalama (≈ −%2,4) gerçeğe daha yakın sonuç verir.",
      k: "1009 resmi not s. 18"
    },
    {
      s: "Standart sapmaları **σ_A = %10** ve **σ_B = %20** olan iki varlık arasındaki korelasyon **−1**'dir. Riski **sıfır** olan portföyde A'nın ağırlığı yaklaşık kaçtır?",
      c: ["%33,3", "%50,0", "%60,0", "%66,7", "%75,0"],
      d: 3,
      a: "ρ = −1 iken σ_p = |w_A σ_A − w_B σ_B| sıfırlanabilir: w_A = σ_B / (σ_A + σ_B) = 20 / 30 ≈ **%66,7**. %33,3 formülü ters kurmaktan (σ_A / toplam), %50 eşit ağırlıktan gelir. Tam negatif korelasyonda risk tamamen ortadan kaldırılabilir.",
      k: "1009 resmi not s. 46"
    },
    {
      s: "Ortalama-Varyans Modeli'nde **minimum varyanslı (en düşük riskli) portföy** etkin sınırın neresinde yer alır?",
      c: ["Etkin sınırın en sağındaki, en riskli uç noktada", "Kayıtsızlık eğrisinin etkin sınıra teğet olduğu noktada", "Etkin sınırın en solundaki başlangıç noktasında", "Risksiz varlığın bulunduğu dikey eksende", "Etkin sınırın tam ortasında"],
      d: 2,
      a: "Fırsat kümesindeki en düşük riskli portföy **etkin sınırın en solundaki başlangıç noktasını** oluşturur; etkin sınır buradan yukarı doğru uzanır. Kayıtsızlık eğrisinin teğet olduğu nokta ise yatırımcının optimal portföyüdür.",
      k: "1009 resmi not s. 46"
    },
    {
      s: "Notlarda **risksiz varlık** için örnek olarak verilen araçlar hangileridir?",
      c: ["Hisse senedi ve yatırım fonu", "Altın ve döviz", "Kurumsal tahvil ve finansman bonosu", "Gayrimenkul ve emtia", "Hazine bonosu ve devlet tahvili"],
      d: 4,
      a: "Risksiz varlığa örnek olarak **hazine bonosu ve devlet tahvili** verilir: devletin bu borçlanma araçlarını geri ödememe ihtimali çok düşük kabul edilir. Kurumsal tahvil ve finansman bonosu ödenmeme riski taşır.",
      k: "1009 resmi not s. 50"
    },
    {
      s: "Notlara göre finans teorisinde **akılcı (rasyonel) bireylerin** risk tutumu nasıl kabul edilir?",
      c: ["Hepsi riskten kaçınır; dereceleri farklıdır", "Hepsi riske kayıtsızdır, yalnızca getiriye bakar", "Hepsi riskten hoşlanır", "Yarısı riskten kaçınır, yarısı riskten hoşlanır", "Risk tutumu servetle ilgisizdir ve hep sabittir"],
      d: 0,
      a: "Notlara göre **tüm akılcı bireyler riskten kaçınan** bir yapıya sahiptir; aralarındaki fark **riskten kaçınma derecesidir**. Bu yüzden fayda fonksiyonundaki A katsayısı yatırımcıdan yatırımcıya değişir.",
      k: "1009 resmi not s. 39"
    },
    {
      s: "Notlardaki küresel hisse endeksi–altın örneğinde (60 aylık veri, korelasyon 0,239) **standart sapması en düşük** portföy yaklaşık hangi **altın ağırlığında** elde edilmiştir?",
      c: ["%0", "%25", "%50", "%70", "%100"],
      d: 2,
      a: "Tabloda standart sapma **%50 altın** ağırlığında en düşük düzeye iner. Getiri/standart sapma oranı ise yaklaşık %70 altın ağırlığında en yüksektir; bu iki noktayı karıştırmamak gerekir. Örnek, düşük korelasyonun riski azalttığını gerçek veriyle gösterir.",
      k: "1009 resmi not s. 43-44"
    },
    {
      s: "Betası **1,2** olan bir hissede pazarın standart sapması **%20**, hissenin şirkete özgü (hata terimi) standart sapması **%15**'tir. Endeks modeline göre hissenin **toplam** standart sapması yaklaşık kaçtır?",
      c: ["%15,00", "%24,00", "%26,55", "%28,30", "%39,00"],
      d: 3,
      a: "σ² = β²σ_M² + σ²(e) = 1,44 × 0,04 + 0,0225 = 0,0801 → σ ≈ **%28,30**. Sistematik ve sistematik olmayan riskler arasındaki kovaryans sıfır olduğu için varyanslar toplanır. %39 standart sapmaları doğrudan toplamaktan (24 + 15), %26,55 betanın karesini almamaktan, %24 yalnızca sistematik kısımdan gelir.",
      k: "1009 resmi not s. 76"
    },
    {
      s: "FVFM varsayımları tartışılırken notlarda **vergiden muaf tutulabilen** yatırımcılara örnek olarak hangileri verilir?",
      c: ["Bireysel yatırımcılar ve yatırım aracı kurumları", "Yardım amaçlı fonlar ve emeklilik yatırım fonları", "Mevduat bankaları ve hayat sigortası şirketleri", "Halka açık şirketler ve holdingler", "Yabancı yatırımcılar ve portföy yönetim şirketleri"],
      d: 1,
      a: "Vergiler konusunda **yardım amaçlı fonlar** ve **emeklilik yatırım fonları** vergiden muaf tutulabilir; bu kurumlar için işlem maliyetleri de ihmal edilebilecek kadar düşüktür. Vergi olmayınca yatırımcı getirinin biçimine (kâr payı ya da sermaye kazancı) kayıtsız kalır.",
      k: "1009 resmi not s. 62"
    },
    {
      s: "Notlara göre pazar portföyüne yatırım yapan **pasif stratejiyi bütün yatırımcılar** izlerse ne olur?",
      c: ["Tüm portföylerin betası kendiliğinden sıfıra iner", "Risksiz faiz oranı kalıcı olarak yükselir", "Pazar portföyü etkin sınırın dışına çıkar", "Analiz yapan kalmaz, sonuç geçerliliğini yitirir", "Tüm hisselerin alfası pozitif ve eşit olur"],
      d: 3,
      a: "Pasif strateji (Yatırım Fonu Teoremi) tek tek analiz yapmadan etkin portföy sağlar. Ama **bütün yatırımcılar** bu stratejiyi izlerse **hiçbiri menkul kıymet analizi yapmaz** ve pasif stratejinin etkin olduğu sonucu **artık geçerli olmaz**; konu piyasa etkinliğiyle ilgilidir.",
      k: "1009 resmi not s. 64"
    },
    {
      s: "FVFM'de piyasadaki riskli varlık **sayısı arttıkça** bir varlığın portföyün toplam riskine katkısını hangi terimler belirler?",
      c: ["Varlığın kendi varyans terimi", "Risksiz faiz oranı", "Varlığın beklenen getirisi", "Varlığın piyasa değeri", "Diğer varlıklarla kovaryansları"],
      d: 4,
      a: "Varlık sayısı arttıkça kovaryans terimlerinin sayısı varyans terimlerinden çok daha hızlı artar; bu yüzden bir varlığın toplam riske katkısını **diğer varlıklarla kovaryansı** (sonuçta pazar portföyüyle kovaryansı) belirler.",
      k: "1009 resmi not s. 67"
    },
    {
      s: "Bütün pazarlanabilir varlıkları içeren pazar portföyü **oluşturulamadığı** için FVFM'nin ex post verilerle test edilebilmesine notlarda hangi cevap verilir?",
      c: ["Endeks veya pazar modeliyle test edilebilir", "Model hiçbir şekilde ve hiçbir veriyle test edilemez", "Yalnızca anket verileriyle test edilebilir", "Pazar portföyü yerine risksiz varlık kullanılır", "Yalnızca tahvil piyasasında test edilebilir"],
      d: 0,
      a: "Ex post verilerle yapılan testlere iki cevap verilir: ex post ortalamalar geleceğin uygun tahmincileridir ve FVFM **endeks veya pazar modelinden** yola çıkarak test edilebilir. Endeks modeli, gözlenemeyen pazar portföyü yerine **gözlenebilir bir endeks** kullanır.",
      k: "1009 resmi not s. 75-76"
    },
    {
      s: "Çok faktörlü modellerde bir varlığın bir faktöre duyarlılığını gösteren **faktör betasına** notlarda başka hangi adlar verilir?",
      c: ["Faktör primi ve faktör risk primi", "Faktör yükü ve faktör duyarlılığı", "Alfa ve hata terimi", "Sharpe katsayısı ve Treynor katsayısı", "Korelasyon ve kovaryans"],
      d: 1,
      a: "Faktör betası, **faktör yükü (factor loading)** ve **faktör duyarlılığı** olarak da adlandırılır. Faktör primi ise o faktöre maruz kalmanın beklenen ödülüdür; ikisi karıştırılmamalıdır.",
      k: "1009 resmi not s. 80"
    },
    {
      s: "**Petrol fiyatının** bir risk faktörü olduğu bir modelde notlara göre hangi şirketin hissesi bu faktöre **negatif duyarlılık** gösterir?",
      c: ["Bir petrol arama şirketi", "Bir rafineri hissesi", "Bir havayolu şirketi", "Bir enerji fonu", "Bir doğal gaz ihracatçısı"],
      d: 2,
      a: "Petrol fiyatı arttığında **havayolu şirketinin** maliyetleri artar ve kârlılığı düşer; bu yüzden hissesi bu faktöre **negatif** duyarlılık gösterir. Petrol üreticileri ise genellikle pozitif duyarlıdır.",
      k: "1009 resmi not s. 85"
    },
    {
      s: "İyi çeşitlendirilmiş bir portföyün şirkete özgü varyansının **σ²(e_P) = Σ wᵢ² σ²(eᵢ)** biçiminde yazılabilmesi için hangi koşul gerekir?",
      c: ["Portföydeki tüm varlıkların betası 1 olmalıdır", "Portföy ağırlıkları tüm varlıklar için eşit olmalıdır", "Faktör risk primi her dönem pozitif olmalıdır", "Hata terimleri birbiriyle korelasyonsuz olmalıdır", "Risksiz faiz oranı sıfır kabul edilmelidir"],
      d: 3,
      a: "Formülde kovaryans terimi yoktur; bu ancak **eᵢ'ler birbirleriyle korelasyonsuz** ise geçerlidir. Tek faktör modelinde eᵢ'ler hem birbirleriyle hem de F ile korelasyonsuz kabul edilir. Varlık sayısı arttıkça ağırlıklar küçülür ve bu varyans sıfıra yaklaşır.",
      k: "1009 resmi not s. 79, 83"
    },
    {
      s: "AFT risk faktörlerini belirlemede yol göstermediği için notlarda faktör seçimine ilişkin hangi **iki genel ilke** önerilir?",
      c: ["Mümkün olduğunca çok faktör kullanmak ve faktörleri her ay değiştirmek", "Yalnızca muhasebe verilerini ve geçmiş fiyatları kullanmak", "Yalnızca makroekonomik faktörleri ve uluslararası faktörleri seçmek", "Faktörleri eşit ağırlıklandırmak ve primlerini sıfır kabul etmek", "Az sayıda açıklayıcı faktör; prim istenen faktörler"],
      d: 4,
      a: "İlk ilke: getirileri yüksek derecede açıklayan **mümkün olduğunca az sayıda** sistematik faktörle yetinmek. İkinci ilke: yatırımcıların özellikle takip ettiği ve maruz kalmanın karşılığında **makul risk primi talep ettiği** faktörleri seçmek.",
      k: "1009 resmi not s. 90"
    },
    {
      s: "Aşağıdakilerden hangisi notlarda sayılan **AFT kullanım alanlarından biri değildir**?",
      c: ["Merkez bankası politika faizinin belirlenmesi", "Sermaye bütçelemesi", "Menkul kıymet değerlemesi", "Yatırım performansının değerlendirilmesi", "Riskli varlıkların beklenen getirisinin tahmini"],
      d: 0,
      a: "AFT; **sermaye bütçelemesi**, **menkul kıymet değerlemesi** ve **performans değerlendirme** gibi alanlarda kullanılır, temelde riskli varlıkların beklenen getirisini açıklar. Politika faizinin belirlenmesi bir para politikası kararıdır, AFT'nin kullanım alanı değildir.",
      k: "1009 resmi not s. 95"
    },
    {
      s: "Notlara göre **öncü göstergeler** reel GSYH'deki değişime göre ne zaman değişir?",
      c: ["GSYH ile aynı anda", "6-8 hafta önce", "6-8 hafta sonra", "1-2 yıl sonra", "3-5 yıl önce"],
      d: 1,
      a: "Öncü göstergeler reel GSYH değişmeden **6-8 hafta önce**, izleyen (takipçi) göstergeler ise 6-8 hafta **sonra** değişir. Eşanlı göstergeler (ör. kişisel gelir, tarım dışı ücretler) GSYH ile birlikte hareket eder.",
      k: "1009 resmi not s. 100"
    },
    {
      s: "Sektörleri kodlarla sınıflandırırken ABD **SIC** kodlarını kullanır. Notlara göre **Türkiye'de** hangi kodlar kullanılır?",
      c: ["GICS kodları", "ISIN kodları", "NACE kodları", "SWIFT kodları", "IBAN kodları"],
      d: 2,
      a: "Ülkeler sektörleri belirli kodlarla tanımlar: ABD **SIC** (Standard Industry Classification) kodlarıyla sektörleri dar tanımlar; **Türkiye'de benzer şekilde NACE kodları** kullanılır. ISIN menkul kıymet, SWIFT/IBAN bankacılık kodlarıdır.",
      k: "1009 resmi not s. 101"
    },
    {
      s: "Notlara göre **boş kapasiteyi doldurmak için fiyat kırmaya** en yatkın sektörler hangi maliyet yapısına sahiptir?",
      c: ["Sabit maliyeti düşük, marjinal maliyeti yüksek sektörler", "Hammaddesi tamamen ithal edilen ve kur riski taşıyan sektörler", "Devlet tarafından fiyatı belirlenen sektörler", "Sabit maliyeti yüksek, marjinal maliyeti düşük sektörler", "Ar-Ge harcaması olmayan sektörler"],
      d: 3,
      a: "**Sabit maliyetlerin yüksek, marjinal maliyetlerin düşük** olduğu otelcilik, havayolu ve yük taşımacılığı gibi sektörlerde firmalar boş kapasiteyi doldurmak için fiyat kırmaya yatkındır. Ürünler benzer ve tedarikçi değiştirme maliyeti düşükse fiyat rekabeti daha da artar.",
      k: "1009 resmi not s. 107"
    },
    {
      s: "Notlara göre **maliyet yaklaşımı** hangi şirketler için teorik olarak **en zayıf** değerleme yöntemlerinden biridir ve neden?",
      c: ["Tasfiye edilecek şirketler; varlıklar piyasa değerinden satılır", "Bankalar; varlıkları likittir", "Gayrimenkul şirketleri; ekspertiz kullanılır", "Holdingler; iştirakler ayrı değerlenir", "Kârlı şirketler; sinerjiyi ve büyüme fırsatlarını yok sayar"],
      d: 4,
      a: "Maliyet yaklaşımı, süreklilik varsayımı altında **kârlı şirketler** için en zayıf yöntemlerdendir: varlıkların birlikte kullanılmasından doğan **sinerjiyi**, insan sermayesini ve gelecekteki **büyüme fırsatlarını** göz ardı eder. Faaliyetini durduracak şirketlerde ve varlık değeri operasyonel değeri aşan yapılarda daha uygundur.",
      k: "1009 resmi not s. 115"
    },
    {
      s: "Notlara göre **faiz oranları düştüğünde** piyasa F/K oranları nasıl etkilenir?",
      c: ["Yükselir; hisseler göreceli cazipleşir", "Düşer; çünkü şirketlerin kârları azalır", "Değişmez; F/K faizden bağımsızdır", "Düşer; yatırımcılar mevduata yönelir", "Önce düşer, sonra kalıcı olarak sabitlenir"],
      d: 0,
      a: "Faiz düştüğünde risksiz araçların getirisi azalır; hisseler göreceli olarak cazipleşir ve talep artar, bu da **F/K oranlarını yukarı çeker**. Yüksek faiz ortamı ise F/K üzerinde baskı yaratır.",
      k: "1009 resmi not s. 136"
    },
    {
      s: "İki aşamalı temettü iskonto modelinde **ilk aşama (yüksek büyüme dönemi)** notlara göre genellikle ne kadar sürer?",
      c: ["1-3 yıl", "5-10 yıl", "10-15 yıl", "15-20 yıl", "20-30 yıl"],
      d: 1,
      a: "İlk aşama, şirketin rekabet avantajıyla süper büyüme oranında (gₛ) büyüdüğü ve genellikle **5 ila 10 yıl** süren dönemdir. Ardından şirketin sonsuza kadar sabit ve daha düşük bir oranla büyüdüğü ikinci aşama gelir.",
      k: "1009 resmi not s. 120"
    },
    {
      s: "Projeksiyon modellerinde net sermaye yatırımları iki bacaklı modellenir. Notlara göre **idame yatırımlarının** neye yakınsaması beklenir?",
      c: ["Net kâra", "Satış artışına", "Net işletme sermayesi artışına", "Temettü ödemelerine", "Yıllık amortisman giderine"],
      d: 4,
      a: "Mevcut kapasiteyi koruyan **idame yatırımlarının** yıllık **amortisman** giderine yakınsaması beklenir; kapasiteyi artıran **büyüme yatırımları** ise satış artışıyla ilişkilendirilir.",
      k: "1009 resmi not s. 124"
    },
    {
      s: "Notlara göre Türkiye'deki **halka arz fiyat tespit raporlarında** ağırlıklı olarak hangi nakit akımı yaklaşımı tercih edilir?",
      c: ["Özsermayeye serbest nakit akımı (ÖSNA)", "Temettü iskonto modeli", "Tasfiye değeri yaklaşımı", "Firmaya serbest nakit akımı (FSNA)", "Defter değeri yaklaşımı"],
      d: 3,
      a: "Türkiye'deki uygulamalarda, özellikle halka arz fiyat tespit raporlarında doğrudan ÖSNA yerine büyük ölçüde **FSNA** yaklaşımı tercih edilir. ÖSNA'nın oynak olması ve sermaye yapısını modellemenin zorluğu bunda etkilidir.",
      k: "1009 resmi not s. 128"
    },
    {
      s: "Aşağıdakilerden hangisi notlarda teknik analizde en çok kullanılan **grafik türleri** arasında sayılmaz?",
      c: ["Pasta grafiği", "Çizgi grafiği", "Çubuk grafik", "Mum grafiği", "Sıfır çarpı (OX) grafiği"],
      d: 0,
      a: "En çok kullanılan grafikler **çizgi**, **çubuk**, **mum** ve **sıfır çarpı (OX)** grafikleridir; fiyat grafikleri lineer, logaritmik veya farklı ölçülerle çizilebilir. Pasta grafiği zaman içindeki fiyat hareketini göstermez.",
      k: "1009 resmi not s. 143"
    },
    {
      s: "Elliott dalga teorisinde etki dalgaları ile düzeltme dalgalarının **grafikte tespit edilmesi** için notlarda ne söylenir?",
      c: ["İkisi de eşit derecede kolay tespit edilir", "Etki dalgaları daha kolay, düzeltmeler daha zor", "Düzeltmeler kolay, etki dalgaları zor tespit edilir", "Yalnızca logaritmik grafikte tespit edilebilirler", "İkisi de yalnızca hacim verisiyle tespit edilir"],
      d: 1,
      a: "5 dalgalık **etki dalgalarının** grafikte tespit edilmesi ve değerlendirilmesi **nispeten kolaydır**; **düzeltme formasyonlarını** tespit etmek ise **daha zordur**. Bu yüzden düzeltmeler çok çeşitli kategorilere (zigzag, yassı, üçgen, bileşik) ayrılır.",
      k: "1009 resmi not s. 145"
    },
    {
      s: "Notlara göre bir hissenin **destek seviyesini aşağı doğru** geçmesinin anlamlı sayılması için ne gerekir?",
      c: ["İşlem miktarının azalması", "RSI'ın 70'in üstüne çıkması", "Fiyatın aynı gün yeniden destek üstünde kapanması", "Bir boşluk oluşmadan kırılması", "Kırılmanın artan işlem miktarıyla desteklenmesi"],
      d: 4,
      a: "Destek seviyesinin aşağı doğru geçilmesinin **artan işlem miktarıyla** desteklenmesi gerekir. Kırılan destek, sonraki yükselişlerde direnç olarak çalışabilir.",
      k: "1009 resmi not s. 155"
    },
    {
      s: "RSI için tavsiye edilen gün sayısı 14'tür. Notlara göre **gün sayısı azaltıldıkça** gösterge nasıl değişir?",
      c: ["Oynaklığı azalır", "Değeri sabitlenir", "Oynaklığı artar", "Yalnızca 50'nin altında kalır", "Hacim göstergesine dönüşür"],
      d: 2,
      a: "RSI'da tavsiye edilen gün sayısı 14'tür; **9** ve **20** günlük RSI da yaygın kullanılır. **Gün sayısı azaltıldıkça göstergenin oynaklığı artar**, yani daha sık ve daha uç sinyaller üretir.",
      k: "1009 resmi not s. 153"
    },
    {
      s: "Notlara göre borsada oluşan fiyatların analiz edilmesi düşüncesi **ne zaman ve nerede** başlamıştır?",
      c: ["17. yüzyılda Hollanda'da", "18. yüzyılda Japonya'da", "20. yüzyılın ortasında İngiltere'de", "19. yüzyılın sonunda Amerika'da", "21. yüzyılın başında Çin'de"],
      d: 3,
      a: "Borsada oluşan fiyatların analiz edilmesi düşüncesi **19. yüzyılın sonunda Amerika'da** başlamış, oradan dünyaya yayılmıştır.",
      k: "1009 resmi not s. 148"
    },
    {
      s: "Notlara göre **Türkiye'de tahvil vadeleri** için hangisi doğrudur?",
      c: ["2 yıldan başlar; özel sektörde 7 yıla kadar çıkar", "Tüm tahviller en fazla 1 yıl vadeli olarak çıkarılır", "Özel sektör tahvilleri 30 yıla kadar çıkar", "Devlet tahvilleri yalnızca 2 yıl vadeli çıkarılır", "Vadeler yasa gereği en fazla 5 yılla sınırlıdır"],
      d: 0,
      a: "Ülkemizde tahvil vadeleri **iki yıldan** başlayıp **özel sektörde 7 yıla**, **devlet tahvillerinde daha uzun** vadelere çıkar. Gelişmiş ve istikrarlı ekonomilerde 20, 30 ve daha uzun vadeli tahviller de bulunur. Bir yıldan kısa vadeli araçlar bonodur.",
      k: "1009 resmi not s. 161"
    },
    {
      s: "Aşağıdakilerden hangisi notlarda sayılan, **tahvil değerini belirleyen dört faktörden biri değildir**?",
      c: ["Tahvilin nominal değeri", "Hisse senedi fiyatı", "Kupon faiz oranı", "Vadeye kalan süre", "Pazar faiz oranı"],
      d: 1,
      a: "Tahvil değeri **nominal değer**, **kupon faizi**, **vade** ve **pazar faiz oranına** bağlıdır; bunların en önemlisi pazar faizidir ve tahvil değeriyle ters yönlü ilişkilidir. İhraççının hisse fiyatı bu dört faktör arasında yoktur.",
      k: "1009 resmi not s. 173"
    },
    {
      s: "**3 yıl** vadeli, **kuponsuz** bir tahvilin vadeye kadar verimi yıllık **%15**'tir. Bu tahvilin **düzeltilmiş süresi** yaklaşık kaçtır?",
      c: ["2,27", "2,50", "2,61", "3,00", "3,45"],
      d: 2,
      a: "Kuponsuz tahvilde Macaulay süresi vadeye eşittir: 3 yıl. Düzeltilmiş süre = 3 / 1,15 ≈ **2,61**. 3,00 Macaulay süresinin kendisi, 3,45 bölme yerine çarpma (3 × 1,15), 2,27 iki kez bölme (3 / 1,15²), 2,50 ise %20 ile bölmektir.",
      k: "1009 resmi not s. 175-176"
    },
    {
      s: "Tahakkuk etmiş faiz hesabındaki **gün sayımı kuralları** için notlarda hangisi belirtilmiştir?",
      c: ["Tüm piyasalar Gerçek/Gerçek kuralını yasal olarak uygulamak zorundadır", "Kurallar SPK tarafından tüm dünya için belirlenir", "Her yatırımcı kuralı kendisi seçer", "Tek bağlayıcı otorite yok; ISDA ve ICMA önerileri esas alınır", "Gün sayımı yalnızca hazine bonolarında yapılır"],
      d: 3,
      a: "Tüm piyasalar için bağlayıcı **tek bir merkezi otorite yoktur**; **ISDA ve ICMA**'nın önerdiği uygulamalar uluslararası piyasalarca benimsenmiş ve **fiilî standart** hâline gelmiştir. Genelde devlet tahvillerinde Gerçek/Gerçek, kurumsal tahvillerde 30/360, hazine bonolarında Gerçek/360 uygulanır.",
      k: "1009 resmi not s. 188"
    },
    {
      s: "Pozisyon taşıma stratejisi (**riding the yield curve**) notlara göre hangi koşulda uygulanır?",
      c: ["Spot eğrisi negatif eğimliyken ve faiz artışı beklenirken", "Spot eğrisi yatayken ve yakın zamanda faiz düşüşü beklenirken", "Kredi makasının hızla açıldığı dönemlerde", "Tahvil vadesine bir günden az kalmışken", "Spot eğrisi pozitif eğimliyken ve eğride değişim beklenmezken"],
      d: 4,
      a: "Strateji, **spot eğrisinin pozitif eğimli** olduğu ve eğride **değişim beklenmediği** durumda uygulanır: tahvil vadeye yaklaştıkça vadeye kadar verimi düşer ve fiyatı yükselir. Eğri pozitif eğimli kalıp değişmedikçe strateji sürekli getiri sağlar.",
      k: "1009 resmi not s. 185"
    },
    {
      s: "Faizler değişmezken **primli** (nominal değerin üstünde fiyatlanan) bir tahvilde pozisyon taşıma getirisinin **fiyat** bileşeni nasıl yansır?",
      c: ["Negatif; fiyat vadeye doğru nominal değere iner", "Pozitif; fiyat vadeye doğru sürekli olarak yükselir", "Sıfır; primli tahvilde fiyat değişmez", "Kupon geliriyle birlikte her zaman sıfırlanır", "Yalnızca kredi makasına bağlıdır"],
      d: 0,
      a: "İskontolu tahvilde fiyat vadeye yaklaştıkça yükseldiği için fiyat değişimi **pozitif** yansır. Tahvil **primli** olsaydı fiyat vadeye doğru nominal değere ineceği için fiyattaki değişim **negatif** yansırdı. Pozisyon taşıma getirisi hem kupon hem fiyat etkisi içerir.",
      k: "1009 resmi not s. 185"
    },
    {
      s: "Notlara göre Moody's, Standard and Poors ve Fitch gibi kuruluşların yaptığı **kredi derecelendirmesi** tahvil yatırımındaki hangi riskle doğrudan ilgilidir?",
      c: ["Tahvilin erken itfa (call) riski", "Likidite riski", "Anapara ve faizin ödenmeme riski", "Beklenmeyen enflasyon riski", "Vade riski"],
      d: 2,
      a: "Kredi derecelendirme kuruluşları ülkeleri ve borçlananları temel ve finansal verilerle derecelendirerek **anapara ve faizin ödenmeme riskini** değerlendirir. En güvenilir kuruluş en düşük faizle borçlanır; risk arttıkça borçlanma faizi de artar.",
      k: "1009 resmi not s. 161"
    },
    {
      s: "Kötü çeşitlendirilmiş bir fon ile iyi çeşitlendirilmiş bir fon birlikte değerlendirildiğinde notlara göre ne olabilir?",
      c: ["İki ölçüt de her zaman aynı sıralamayı verir", "Kötü çeşitlendirilmiş fon Sharpe'a göre daima daha iyi çıkar", "Treynor ölçütü hesaplanamaz", "Treynor'a göre iyi, Sharpe'a göre kötü çıkabilir", "Sharpe ölçütü negatif olur"],
      d: 3,
      a: "Treynor yalnızca **sistematik riski** (beta), Sharpe **toplam riski** dikkate alır. Kötü çeşitlendirilmiş fonun standart sapması yüksek olduğu için **Treynor'a göre iyi, Sharpe'a göre kötü** çıkabilir; iki ölçütün aynı sıralamayı vermesi her zaman mümkün değildir.",
      k: "1009 resmi not s. 204"
    },
    {
      s: "Notlara göre **Treynor ölçütünün** eksik kaldığı ve bu eksikliği gidermek için hangi ölçütün geliştirildiği konu hangisidir?",
      c: ["Toplam riski ölçememesi; M² geliştirilmiştir", "Negatif betayı tanımaması; Sortino geliştirilmiştir", "Referans portföy kullanmaması; bilgi ölçütü geliştirilmiştir", "Aşağı yönlü riski ayrı ölçmemesi; yakalama ölçütü geliştirilmiştir", "Farkın ekonomik anlamını vermemesi; Jensen alfası geliştirilmiştir"],
      d: 4,
      a: "Treynor portföyleri riske göre sıralar ama aradaki farkın **ekonomik anlamlılığı** (servete kaç puanlık getiri olarak yansıdığı) hakkında bilgi vermez. Betaya göre düzeltilmiş farkı doğrudan getiri yüzdesi olarak ölçmek için **Jensen alfası (farksal getiri)** geliştirilmiştir.",
      k: "1009 resmi not s. 204"
    },
    {
      s: "Aylık aktif getirilerin standart sapmasıyla bulunan **aylık takip hatası %1**'dir. Notlardaki yönteme göre **yıllıklandırılmış takip hatası** yaklaşık kaçtır?",
      c: ["%0,29", "%1,00", "%3,46", "%12,00", "%12,68"],
      d: 2,
      a: "Standart sapma zamanın karekökü ile ölçeklenir: %1 × √12 ≈ **%3,46** (notlarda %0,95 × √12 = %3,293). %12 aylık değeri 12 ile çarpmaktan, %12,68 getiri gibi bileşiklemekten (1,01¹² − 1), %0,29 ise √12'ye bölmekten gelir.",
      k: "1009 resmi not s. 210"
    },
    {
      s: "Notlara göre **özelleştirilmiş referans portföy (custom benchmark)** tasarlanırken **ilk adım** hangisidir?",
      c: ["Yatırım amaçlarının net biçimde belirlenmesi", "Menkul kıymetlerin ağırlıklandırılması", "Geçmiş performansın endeksle karşılaştırılması", "Portföy yöneticisinin ücretinin belirlenmesi", "Referans portföyün kamuya ilan edilmesi"],
      d: 0,
      a: "Adımlar: (1) risk-getiri tercihleri ve stratejiler doğrultusunda **yatırım amaçlarının net belirlenmesi**, (2) amaçlarla uyumlu menkul kıymet sepetinin oluşturulması, (3) seçilen menkul kıymetlerin ağırlıklandırılması.",
      k: "1009 resmi not s. 234"
    },
    {
      s: "Notlardaki **stil endeksleri** tablosunda **MSCI Emerging Markets** endeksi hangi türde sınıflandırılmıştır?",
      c: ["Faktör", "Coğrafya", "Sektör", "Büyüklük", "Tematik yatırım"],
      d: 1,
      a: "Tabloda Russell 1000 Growth/Value ve S&P 500 Growth/Value **faktör**, S&P 500 Information Technology ve MSCI World Energy **sektör**, MSCI Emerging Markets ve MSCI Pacific ise **coğrafya** türünde stil endeksleridir.",
      k: "1009 resmi not s. 233"
    },
    {
      s: "Notlara göre **sektör rotasyon portföylerinde** izlenen yatırım stratejisi ve öne çıkan performans bileşeni hangisidir?",
      c: ["Aşağıdan yukarıya; hisse seçimi", "Pasif endeksleme; takip hatası", "Aşağıdan yukarıya; temettü verimi", "Yukarıdan aşağıya; hisse seçimi", "Yukarıdan aşağıya; zamanlama"],
      d: 4,
      a: "Sektör rotasyonu, konjonktüre göre uygun sektöre ağırlık veren aktif bir stratejidir; içerik sektör performanslarıyla şekillendiği için **yukarıdan aşağıya (top-down)** yaklaşım izlenir. Taktiksel olarak sık revize edildikleri için agresiftir ve öne çıkan bileşen **zamanlamadır**.",
      k: "1009 resmi not s. 230"
    }
  ]
});
