// SPL Düzey 3 çalışma programı: dersler, günlük okuma planı ve içerik dosyaları.
// "hazir: true" olan günlerin içeriği icerik/<kod>/gunXX.js dosyasındadır.
// Sayfa numaraları resmi çalışma notunun basılı sayfa numaralarıdır.
// Düzey 3'ün 12 dersinden 9'u Düzey 2 ile ortaktır. Bunlar Düzey 2'nin programından alınır
// (Düzey 2 de 1003, 1005, 1012'yi Düzey 1'den alır); içerikleri ve PDF'leri o düzeylerin
// klasöründedir ("kok"). Bu dosyadan önce Düzey 1 ve Düzey 2 program.js yüklenmelidir.
(function () {
  var D2 = window.SPL_PROGRAM;
  var D2_KOK = "../../duzey-2/uygulama/";
  function ortak(kod) {
    var d = D2.dersler.filter(function (x) { return x.kod === kod; })[0];
    return Object.assign({}, d, {
      kok: d.kok || D2_KOK,
      ortak: d.kok ? "Düzey 1 ve 2 ile ortak" : "Düzey 2 ile ortak"
    });
  }
  function yakinda(kod, ad, kisa) { return { kod: kod, ad: ad, kisa: kisa, gunler: [] }; }

  window.SPL_PROGRAM = {
    surum: "2026-12-07",
    duzey: 3,
    anahtar: "spl-ilerleme-duzey3-v1", // Düzey 1 ve 2'den ayrı ilerleme kaydı
    basari: { konuMin: 50, ortalamaMin: 60 },
    dersSonuBaraj: 75,
    dersSonuSoru: 25,
    denemeDakika: 45,
    dersler: [
      {
        kod: "1008",
        ad: "Genel Ekonomi",
        kisa: "Genel Ekonomi",
        pdf: "../kaynaklar/calisma-notlari/1008_Genel_Ekonomi.pdf",
        pdfResmi: "https://spl.com.tr/wp-content/uploads/2026/08/1008_MKT_30062026_202608101106.pdf", // internetten açılınca
        pdfOfset: 7, // PDF sayfası = basılı sayfa + 7
        gunler: [
          { no: 1,  bolum: "Temel Kavramlar", baslik: "Ekonominin temelleri (1): kıtlık, ekonomik sistemler ve fayda", sayfa: [1, 6], hazir: true },
          { no: 2,  bolum: "Temel Kavramlar", baslik: "Ekonominin temelleri (2): mal türleri, değer, üretim faktörleri ve üretim olanakları", sayfa: [7, 12], hazir: true },
          { no: 3,  bolum: "Temel Kavramlar", baslik: "Fiyat mekanizması: talep, arz ve piyasa dengesi", sayfa: [13, 21], hazir: true },
          { no: 4,  bolum: "Temel Kavramlar", baslik: "Esneklik, üretim ve maliyetler", sayfa: [22, 30], hazir: true },
          { no: 5,  bolum: "Temel Kavramlar", baslik: "Piyasalar: ölçek ekonomileri, tam rekabet, monopol ve oligopol", sayfa: [31, 39], hazir: true },
          { no: 6,  bolum: "Para Politikaları", baslik: "Paranın tanımı ve çeşitleri; para arzı yaklaşımları", sayfa: [47, 52], hazir: true },
          { no: 7,  bolum: "Para Politikaları", baslik: "Para piyasası (2) ve finansal piyasalar", sayfa: [53, 60], hazir: true },
          { no: 8,  bolum: "Para Politikaları", baslik: "Merkez bankaları", sayfa: [61, 67], hazir: true },
          { no: 9,  bolum: "Para Politikaları", baslik: "Para politikası araçları ve amaçları", sayfa: [68, 72], hazir: true },
          { no: 10, bolum: "Para Politikaları", baslik: "Para politikası çeşitleri: daraltıcı ve genişletici", sayfa: [73, 76], hazir: true },
          { no: 11, bolum: "Maliye Politikaları", baslik: "Maliye politikasının kapsamı: kamu giderleri ve gelirleri", sayfa: [81, 86], hazir: true },
          { no: 12, bolum: "Maliye Politikaları", baslik: "Bütçe ve maliye politikasının araçları ve amaçları", sayfa: [87, 92], hazir: true },
          { no: 13, bolum: "Maliye Politikaları", baslik: "Maliye politikası çarpanı ve çeşitleri", sayfa: [93, 97], hazir: true },
          { no: 14, bolum: "Maliye Politikaları", baslik: "Mal ve para piyasalarında denge; ekonomik görüşler", sayfa: [98, 104], hazir: true },
          { no: 15, bolum: "Makroekonomik Göstergeler", baslik: "GSYH, milli gelir ve büyüme göstergeleri", sayfa: [108, 114], hazir: true },
          { no: 16, bolum: "Makroekonomik Göstergeler", baslik: "İstihdam ve işsizlik göstergeleri", sayfa: [115, 118], hazir: true },
          { no: 17, bolum: "Makroekonomik Göstergeler", baslik: "Fiyat istikrarı, enflasyon ve enflasyon göstergeleri", sayfa: [119, 123], hazir: true },
          { no: 18, bolum: "Makroekonomik Göstergeler", baslik: "Fiyat ve finans göstergeleri, TCMB verileri, güven endeksleri", sayfa: [124, 131], hazir: true },
          { no: 19, bolum: "Makroekonomik Göstergeler", baslik: "Konjonktürel dalgalanmalar ve nedenleri", sayfa: [132, 136], hazir: true },
          { no: 20, bolum: "Makroekonomik Göstergeler", baslik: "Ekonomik büyüme ve potansiyel büyümenin ölçümü", sayfa: [137, 141], hazir: true },
          { no: 21, bolum: "Makroekonomik Göstergeler", baslik: "Büyümenin belirleyicileri, Solow modeli, orta gelir tuzağı", sayfa: [141, 149], hazir: true },
          { no: 22, bolum: "Dış Ticaret ve Uluslararası Ekonomi", baslik: "Dış ticaret teorileri ve ödemeler dengesi", sayfa: [154, 159], hazir: true },
          { no: 23, bolum: "Dış Ticaret ve Uluslararası Ekonomi", baslik: "Dış ticaret uygulamaları, döviz piyasası ve çapraz kur", sayfa: [159, 166], hazir: true },
          { no: 24, bolum: "Dış Ticaret ve Uluslararası Ekonomi", baslik: "Vadeli döviz piyasası ve uluslararası parite koşulları", sayfa: [167, 173], hazir: true },
          { no: 25, bolum: "Dış Ticaret ve Uluslararası Ekonomi", baslik: "Döviz kuru rejimleri, kur modelleri ve carry trade", sayfa: [174, 180], hazir: true },
          { no: 26, bolum: "Dış Ticaret ve Uluslararası Ekonomi", baslik: "Mundell-Fleming modeli", sayfa: [181, 187], hazir: true }
        ],
        dersSonu: true,
        deneme: true
      },
      {
        kod: "1009",
        ad: "Temel Finans Matematiği ve Değerleme Yöntemleri",
        kisa: "Finans Matematiği",
        pdf: "../kaynaklar/calisma-notlari/1009_Temel_Finans_Matematigi_ve_Degerleme_Yontemleri.pdf",
        pdfResmi: "https://spl.com.tr/wp-content/uploads/2026/11/1009_MKT_30062026_202611181036.pdf", // internetten açılınca
        pdfOfset: 6, // PDF sayfası = basılı sayfa + 6
        gunler: [
          { no: 1,  bolum: "Paranın Zaman Değeri ve Faiz Hesaplamaları", baslik: "Faiz hesaplamaları: basit, bileşik, efektif ve sürekli faiz", sayfa: [1, 5], hazir: true },
          { no: 2,  bolum: "Paranın Zaman Değeri ve Faiz Hesaplamaları", baslik: "Gelecekteki ve bugünkü değer; anüiteler", sayfa: [6, 11], hazir: true },
          { no: 3,  bolum: "Paranın Zaman Değeri ve Faiz Hesaplamaları", baslik: "Dönem başı anüite, kredi taksiti, kalan borç ve perpetüite", sayfa: [12, 15], hazir: true },
          { no: 4,  bolum: "Getiri ve Risk", baslik: "Getirinin ölçülmesi: elde tutma, aritmetik/geometrik ortalama, para ağırlıklı getiri", sayfa: [16, 20], hazir: true },
          { no: 5,  bolum: "Getiri ve Risk", baslik: "Zaman ağırlıklı, yıllıklandırılmış, beklenen ve portföy getirisi", sayfa: [20, 24], hazir: true },
          { no: 6,  bolum: "Getiri ve Risk", baslik: "Vergi, enflasyon, giderler ve kaldıraç", sayfa: [25, 27], hazir: true },
          { no: 7,  bolum: "Getiri ve Risk", baslik: "Risk, varyans, standart sapma ve semivaryans", sayfa: [28, 30], hazir: true },
          { no: 8,  bolum: "Getiri ve Risk", baslik: "Kovaryans, korelasyon ve portföy riski", sayfa: [31, 34], hazir: true },
          { no: 9,  bolum: "Getiri ve Risk", baslik: "Risk primleri, risksiz varlık ve kaldıraç, normal dağılım", sayfa: [34, 37], hazir: true },
          { no: 10, bolum: "Portföy Teorisi", baslik: "Fayda teorisi ve kayıtsızlık eğrileri", sayfa: [38, 42], hazir: true },
          { no: 11, bolum: "Portföy Teorisi", baslik: "Markowitz Ortalama-Varyans Modeli", sayfa: [43, 48], hazir: true },
          { no: 12, bolum: "Portföy Teorisi", baslik: "Tobin Portföy Seçimi Teoremi ve varlık bileşim doğrusu", sayfa: [49, 58], hazir: true },
          { no: 13, bolum: "Finansal Varlıkları Fiyatlama Modelleri", baslik: "FVFM: amaçlar, sermaye pazarı doğrusu ve varsayımlar", sayfa: [59, 63], hazir: true },
          { no: 14, bolum: "Finansal Varlıkları Fiyatlama Modelleri", baslik: "Pazar portföyü, beta ve FVFM denklemi", sayfa: [64, 69], hazir: true },
          { no: 15, bolum: "Finansal Varlıkları Fiyatlama Modelleri", baslik: "MKPD, alfa, beta tahmini, endeks ve pazar modeli", sayfa: [69, 77], hazir: true },
          { no: 16, bolum: "Arbitraj Fiyatlama Modeli", baslik: "Arbitraj ve faktör modelleri", sayfa: [78, 82], hazir: true },
          { no: 17, bolum: "Arbitraj Fiyatlama Modeli", baslik: "AFT önermeleri ve arbitraj fırsatları", sayfa: [82, 90], hazir: true },
          { no: 18, bolum: "Arbitraj Fiyatlama Modeli", baslik: "Tekil varlıklar, Chen-Roll-Ross, Fama-French, Carhart; AFT ve FVFM", sayfa: [90, 96], hazir: true },
          { no: 19, bolum: "Temel Analiz", baslik: "Ekonomi analizi, döngüler, göstergeler ve sektör analizi", sayfa: [97, 102], hazir: true },
          { no: 20, bolum: "Temel Analiz", baslik: "Porter'ın beş rekabet gücü", sayfa: [102, 109], hazir: true },
          { no: 21, bolum: "Temel Analiz", baslik: "Finansal modelleme ve maliyet yaklaşımı", sayfa: [109, 115], hazir: true },
          { no: 22, bolum: "Temel Analiz", baslik: "Temettü iskonto modelleri", sayfa: [115, 122], hazir: true },
          { no: 23, bolum: "Temel Analiz", baslik: "Serbest nakit akımları", sayfa: [122, 128], hazir: true },
          { no: 24, bolum: "Temel Analiz", baslik: "AOSM, uç değer, özsermaye değeri ve hassasiyet analizi", sayfa: [128, 133], hazir: true },
          { no: 25, bolum: "Temel Analiz", baslik: "Piyasa çarpanları", sayfa: [133, 142], hazir: true },
          { no: 26, bolum: "Teknik Analiz", baslik: "Elliott dalgaları ve trendler", sayfa: [143, 150], hazir: true },
          { no: 27, bolum: "Teknik Analiz", baslik: "Göstergeler, kanallar, destek-direnç, formasyonlar ve boşluklar", sayfa: [150, 160], hazir: true },
          { no: 28, bolum: "Sermaye Piyasası Araçlarının Değerlemesi", baslik: "Tahvil: riskler, değerleme ve verim ölçüleri", sayfa: [161, 164], hazir: true },
          { no: 29, bolum: "Sermaye Piyasası Araçlarının Değerlemesi", baslik: "Spot, başa baş ve vadeli faizler; arbitrajsız fiyatlama", sayfa: [165, 172], hazir: true },
          { no: 30, bolum: "Sermaye Piyasası Araçlarının Değerlemesi", baslik: "Fiyat değişkenliği, süre ve süre açığı", sayfa: [173, 180], hazir: true },
          { no: 31, bolum: "Sermaye Piyasası Araçlarının Değerlemesi", baslik: "Konveksite, dönem getirisi ve kredi makası", sayfa: [180, 187], hazir: true },
          { no: 32, bolum: "Sermaye Piyasası Araçlarının Değerlemesi", baslik: "Temiz-kirli fiyat, matrix fiyatlama ve getiri makasları", sayfa: [187, 195], hazir: true },
          { no: 33, bolum: "Sermaye Piyasası Araçlarının Değerlemesi", baslik: "Swap eğrisi, enflasyona dayalı ve değişken faizli tahviller, bonolar", sayfa: [192, 198], hazir: true },
          { no: 34, bolum: "Portföy Performans Ölçüm Teknikleri", baslik: "Performans ölçümü, getiri türleri, Sharpe, Treynor ve M²", sayfa: [199, 205], hazir: true },
          { no: 35, bolum: "Portföy Performans Ölçüm Teknikleri", baslik: "Sortino, Jensen, değerlendirme, bilgi ve yakalama ölçütleri", sayfa: [205, 212], hazir: true },
          { no: 36, bolum: "Portföy Performans Ölçüm Teknikleri", baslik: "Performans atfı (BHB), risk katkısı ve şans testleri", sayfa: [212, 221], hazir: true },
          { no: 37, bolum: "Portföy Performans Ölçüm Teknikleri", baslik: "Faktör bazlı performans analizi, aktif pay ve portföy türleri", sayfa: [221, 231], hazir: true },
          { no: 38, bolum: "Portföy Performans Ölçüm Teknikleri", baslik: "Referans portföyler, stil analizi ve kalite standartları", sayfa: [231, 236], hazir: true }
        ],
        dersSonu: true,
        deneme: true
      },
      ortak("1002"),
      ortak("1004"),
      ortak("1006"),
      ortak("1007"),
      ortak("1010"),
      ortak("1016"),
      ortak("1003"),
      ortak("1005"),
      ortak("1012"),
      {
        kod: "1013",
        ad: "Kurumlarda ve Sermaye Piyasasında Vergilendirme",
        kisa: "Vergilendirme",
        pdf: "../kaynaklar/calisma-notlari/1013_Kurumlarda_ve_Sermaye_Piyasasinda_Vergilendirme.pdf",
        pdfResmi: "https://spl.com.tr/wp-content/uploads/2026/07/1013_MKT_30062026_202607141501.pdf", // internetten açılınca
        pdfOfset: 7, // PDF sayfası = basılı sayfa + 7
        gunler: [
          { no: 1,  bolum: "Vergi Hukukunun Temel Kavramları", baslik: "Türk vergi sistemi, güncel oranlar ve vergi hukukunun temel kavramları", sayfa: [1, 7], hazir: true },
          { no: 2,  bolum: "Vergi Hukukunun Temel Kavramları", baslik: "Kurumlarda mükellefiyet, VKN ve mukimlik belgesi, beyanname türleri, cezalar ve zamanaşımı", sayfa: [8, 13], hazir: true },
          { no: 3,  bolum: "Kurumlar Vergisi", baslik: "Kurumlar vergisi mükellefleri; iştirak, yurt dışı iştirak ve emisyon primi istisnaları", sayfa: [14, 17], hazir: true },
          { no: 4,  bolum: "Kurumlar Vergisi", baslik: "Fon ve ortaklık kazançları istisnası, satış kazancı istisnası, sat-kirala-geri al", sayfa: [17, 20], hazir: true },
          { no: 5,  bolum: "Kurumlar Vergisi", baslik: "VKŞ satışları, kanuni takip, İstanbul Finans Merkezi, yurt dışı şube kazançları", sayfa: [20, 25], hazir: true },
          { no: 6,  bolum: "Kurumlar Vergisi", baslik: "Yabancı fon kazançları, sınai mülkiyet istisnası, kâr payı stopajı, indirimli oranlar, KKM dönüşümü", sayfa: [25, 29], hazir: true },
          { no: 7,  bolum: "Kurumlar Vergisi", baslik: "İndirimler, indirilecek giderler ve kanunen kabul edilmeyen giderler", sayfa: [29, 34], hazir: true },
          { no: 8,  bolum: "Kurumlar Vergisi", baslik: "Türev ürünlerden kurum kazancı, dar mükellef türev kesintisi ve zarar mahsubu", sayfa: [34, 38], hazir: true },
          { no: 9,  bolum: "Kurumlar Vergisi", baslik: "Birleşme, devir, bölünme, hisse değişimi ve örtülü sermaye", sayfa: [38, 44], hazir: true },
          { no: 10, bolum: "Kurumlar Vergisi", baslik: "Transfer fiyatlandırması yoluyla örtülü kazanç dağıtımı", sayfa: [44, 47], hazir: true },
          { no: 11, bolum: "Kurumlar Vergisi", baslik: "Sermaye azaltımında vergilendirme", sayfa: [47, 56], hazir: true },
          { no: 12, bolum: "Kurumlar Vergisi", baslik: "Beyan ve ödeme, dar mükellef kurumlar ve yurt içi asgari kurumlar vergisi", sayfa: [57, 59], hazir: true },
          { no: 13, bolum: "Kurumlar Vergisi", baslik: "Yerel ve küresel asgari tamamlayıcı KV, vergiye uyumlu mükellef indirimi ve varlık barışı", sayfa: [59, 65], hazir: true },
          { no: 14, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Finansal araçlar, MSİ ve DAK'ın temelleri, ikili vergileme sistemi", sayfa: [65, 70], hazir: true },
          { no: 15, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Tam mükellef gerçek kişilerde hisse senedi kâr payları ve alım satım kazançları", sayfa: [70, 74], hazir: true },
          { no: 16, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Devlet ve özel sektör tahvil ve bonoları, Eurobond, beyan ve ödeme", sayfa: [74, 78], hazir: true },
          { no: 17, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Kira sertifikaları, ters repo ve mevduat faizleri", sayfa: [79, 83], hazir: true },
          { no: 18, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Yatırım fonları, yatırım ortaklıkları ve varantlar", sayfa: [83, 86], hazir: true },
          { no: 19, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Dar mükellef gerçek kişiler, ÇVÖA ve vadeli işlem stopajı", sayfa: [86, 95], hazir: true },
          { no: 20, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Türevlerde BSMV, kurumların menkul kıymet gelirleri ve üç aylık zarar mahsubu (2006 geçişi)", sayfa: [95, 99], hazir: true },
          { no: 21, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Geçici 67 tevkifat sorumluları, saklamacılar, tezgâh üstü işlemler, ödünç, beyan, kapsam", sayfa: [99, 104], hazir: true },
          { no: 22, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Tevkifat dışı gelirler ve matrah: FIFO, ödünç/teminat, açığa satış, veraset, sermaye artırımı, rüçhan kuponu", sayfa: [104, 109], hazir: true },
          { no: 23, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Kuponlu tahvilde işlemiş faiz, döviz ve endeksli kıymetler, vadeli işlem ve opsiyonda tevkifat", sayfa: [109, 117], hazir: true },
          { no: 24, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Swap örnekleri, aynı tür kıymetler, zarar devri ve ihtiyari beyan", sayfa: [117, 124], hazir: true },
          { no: 25, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Virman, fiziken teslim, matrahlar, hesaplar, bildirimler ve Geçici 67/3", sayfa: [124, 129], hazir: true },
          { no: 26, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Yatırım fon ve ortaklıklarının vergilendirilmesi", sayfa: [129, 135], hazir: true },
          { no: 27, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Eurobond gelirleri ve Darphane sertifikaları", sayfa: [136, 140], hazir: true },
          { no: 28, bolum: "Sermaye Piyasası Araçlarının Vergilendirilmesi", baslik: "Geçici 67 rejimi: saklamacılar, ADR, beyan, A/B tipi portföy ve oran yetkisi", sayfa: [140, 169], hazir: true },
          { no: 29, bolum: "Ekler", baslik: "Ek 1-2: kurumların menkul kıymet gelirleri", sayfa: [170, 181], hazir: true },
          { no: 30, bolum: "Ekler", baslik: "Ek 3-5: gerçek kişilerin menkul kıymet gelirleri ve beyan takvimi", sayfa: [182, 194], hazir: true }
        ],
        dersSonu: true,
        deneme: true
      }
    ]
  };
})();
