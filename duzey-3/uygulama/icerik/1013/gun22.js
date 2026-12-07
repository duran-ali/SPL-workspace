SPL.gun("1013", 22, {
  okuma: `
## Bugünün haritası
Geçici 67/1 tevkifatının **dışında kalan** gelirler ve **tevkifat matrahının** bulunması: alış-satış farkı, komisyon ve BSMV, **FIFO** ve gün içi **ağırlıklı ortalama fiyat**, ödünç ve teminat, açığa satış, miras yoluyla edinilen kıymetler, **sermaye artırımlarında** maliyet ve **rüçhan kuponu** maliyeti. Notun örnekleri sayısal; hesap mantığını öğrenin.

1. Tevkifat dışında kalan gelirler
2. Alım satımda matrah: komisyon, BSMV, komisyon iadesi
3. FIFO ve ağırlıklı ortalama fiyat
4. Ödünç ve teminat; düzeltmeler
5. Açığa satış
6. Veraset veya ivazsız edinim
7. Sermaye artırımlarında alış tarihi ve bedeli
8. Rüçhan hakkı kuponunun maliyeti

---

## 1. Tevkifat dışında kalan gelirler
> [!ezber] Genel kapsamda olsa da **tevkifata tabi olmayanlar**:
> - **Hazine'nin yurt dışında** ihraç ettiği kıymetlerin (**Eurobond**) alım satım, itfa ve dönemsel getirileri,
> - **Hisse senedi kâr payları**,
> - Tam mükellef kurumlara ait, **BİST'te işlem gören** ve **1 yıldan fazla** tutulan hisse senetleri ile portföyünün sürekli **en az %51**'i BİST hisse senedi olan fonların **1 yıldan fazla** tutulan katılma belgeleri,
> - **Geçici 67/9:** 01.01.2006'dan **önce ihraç edilmiş** tahvil, Hazine bonosu, TOKİ ve ÖİB kıymetlerinin gelirleri,
> - **Geçici 67/10:** 01.01.2006'dan **önce iktisap edilmiş** kıymetlerin elden çıkarılması veya elde tutulmasından doğan gelirler. (s. 104-105)

- Değişken fonlarda %51 şartı **Takasbank**'ın günlük açıkladığı bilgilere göre izlenir; şart bozulursa **ertesi günden** itibaren tevkifat yapılır.
- BİST'te 1 yıldan fazla tutulan tam mükellef kurum hisselerinin kazancında **GVK mük. 80** de uygulanmaz; yıllık beyanname verilmez. (s. 105, dipnot)

## 2. Alım satımda matrah
> [!ezber] Matrah = **satış bedeli − alış bedeli**. Alış ve satışta ödenen **komisyonlar** ile **BSMV** dikkate alınır; **başka hiçbir gider** indirilemez. İşlem hacmi vb. nedeniyle **iade edilen komisyonlar**, ilgili işleme bağlanmadan **iadenin yapıldığı dönemin** matrahına eklenir. (s. 105)

## 3. FIFO ve ağırlıklı ortalama fiyat
- Aynı kıymetten farklı tarihlerde alınıp bir kısmı satılırsa alış bedeli **ilk giren ilk çıkar (FIFO)** yöntemiyle bulunur.
- **Aynı gün** içindeki işlemlerde **ağırlıklı ortalama fiyat (AOF)** bilgisi kullanılabilir, ama matrah yine FIFO'ya göre belirlenir. AOF seçilip kıymetler ertesi güne devrederse, izleyen günlere AOF ile bulunan maliyet aktarılır.
- Seçilen yöntem, müşterinin o kurumdaki portföyündeki kıymetler **tamamen elden çıkarılıncaya kadar** değiştirilemez.
- Bu yöntemler yalnızca **01.01.2006'dan sonra** edinilen kıymetlere uygulanır; öncekilere 31.12.2005 itibarıyla geçerli hükümler uygulanır. (s. 105-106)

> [!bilgi] **Örnek (s. 106):** Bay (A): 3.1.2015'te 10.000 adet × 5 TL; 2.2.2015'te 5.000 × 4 TL; 8.5.2015'te 6.000 adet 36.000 TL'ye satış; 9.5.2015'te 8.000 × 4,5 TL; 12.5.2015'te 12.000 adet 60.000 TL'ye satış.
> - 1. satışın maliyeti: 6.000 × 5 = 30.000 → matrah **6.000 TL**.
> - 2. satışın maliyeti: (4.000 × 5) + (5.000 × 4) + (3.000 × 4,5) = 53.500 → matrah 60.000 − 53.500 = **6.500 TL**.
> - Hisse senedinde oran **%0**; MKYO hissesi olsaydı **%10**.

## 4. Ödünç ve teminat; düzeltmeler
> [!ezber] Teminat gösterilen veya ödünç verilen kıymetler müşteri portföyünde sayılır; ancak **maliyet hesabında** **ödünç verilenler portföy dışında**, **teminat gösterilenler portföy içinde** varsayılır. (s. 106-107)

> [!bilgi] **Örnek (s. 107):** 100 adet × 2 TL alış; 40 adet ödünç verme; 60 adet teminat; 100 adet × 3 TL alış; 100 adet × 4 TL satış. Maliyet: 60 × 2 + 40 × 3 = 240 TL; matrah 400 − 240 = **160 TL**.

- Matrah hesaplandıktan sonra geçmiş tarihli bir kıymet portföye girerse veya virman geç ulaşırsa **geriye dönük düzeltme gerekmez**.
- Yanlış hesaba kayıt, hatalı fiyat veya miktar gibi **hatalar** ise **geriye dönük düzeltilir**; beyanname verilmişse VUK'a göre **düzeltme beyannamesi** verilebilir. (s. 107)

## 5. Açığa satış
Kıymet alınmadan önce satılırsa (açığa satış), matrah **satıştan sonraki ilk alış** esas alınarak bulunur.

> [!bilgi] **Örnek (s. 107):** 100.000 adet × 4 TL açığa satış; sonra 100.000 adet × 3,80 TL ve 150.000 adet × 3,60 TL alış. Matrah, ilk alışa göre: 400.000 − 380.000 = **20.000 TL**.

## 6. Veraset veya ivazsız edinim
- VİV Kanunu md. 10: matrah, intikal eden malların **VUK**'a göre değeridir; VUK md. 294: hisse senedi ve tahviller **borsa rayici** ile, borsada kayıtlı olmayanlar **emsal bedeli** ile değerlenir.

> [!ezber] Miras yoluyla gelen kıymetler **ölüm tarihinde**, diğer bedelsiz intikallerde **hukuken iktisap tarihinde** edinilmiş sayılır; alış bedeli o tarihteki **borsa rayici** (borsada yoksa **emsal bedeli**) olur. Varis satarsa bu alış bedeline göre Geçici 67 tevkifatı yapılır. (s. 107-108)

## 7. Sermaye artırımları
- **Alış tarihi:** sermaye ve kâr yedeklerinden bedelsiz alınan hisselerde ve rüçhan hakkıyla bedelli alınan hisselerde, **eski hisselerin alış tarihi** esas alınır.

> [!ezber] **Alış bedeli (hisse başına):**
> | Artırım | Formül |
> |---|---|
> | **Sermaye yedeklerinden** | Eski hisselerin alış bedeli ÷ artırım sonrası toplam hisse sayısı |
> | **Kâr yedeklerinden** | (Eski alış bedeli + yeni hisselerin **itibari değeri**) ÷ toplam hisse sayısı |
> | **Bedelli (rüçhan hakkıyla)** | (Eski alış bedeli + yeni hisseler için **ödenen bedel**) ÷ toplam hisse sayısı |

> [!bilgi] **Örnekler (s. 108-109):**
> - **Bedelsiz (sermaye yedeği):** 2.000 adet 15.000 TL'ye alındı; %50 bedelsizle 1.000 adet geldi. Hisse başı maliyet 15.000 ÷ 3.000 = **5 TL**. 2.000 adet 16.000 TL'ye satılırsa matrah 16.000 − 10.000 = **6.000 TL**.
> - **Bedelli:** 1.000 adet 4.000 TL'ye alındı; %50 bedelli artırımda rüçhan fiyatı 1 TL, 500 TL ödenip 500 adet alındı. Hisse başı maliyet (4.000 + 500) ÷ 1.500 = **3 TL**. 800 adet 5.000 TL'ye satılırsa matrah 5.000 − 2.400 = **2.600 TL**.

## 8. Rüçhan hakkı kuponunun maliyeti
Rüçhan kuponu hisseden bağımsız satılırsa:

> [!ezber] **Kupon maliyeti** = [(mevcut hisselerin alış bedeli + rüçhan hakkı kullanma maliyeti) ÷ (mevcut + elde edilecek hisse sayısı) − rüçhan hakkı kullanım fiyatı] × sermaye artırım oranı. Kupon maliyeti hissenin orijinal maliyetinden düşülerek elde kalan hissenin maliyeti izlenir. (s. 109)

> [!bilgi] **Örnek (s. 109):** 1.000 adet 10.000 TL'ye alındı; %50 bedelli artırım, rüçhan fiyatı 1 TL. Kupon maliyeti = [(10.000 + 500) ÷ (1.000 + 500) − 1] × %50 = (7 − 1) × 0,5 = **3 TL**. Elde kalan hissenin maliyeti 10 − 3 = **7 TL**.
`,
  sorular: [
    {
      s: "Aşağıdaki gelirlerden hangisi Geçici 67/1 kapsamında **tevkifata tabidir**?",
      c: ["Hazine'nin yurt dışında ihraç ettiği Eurobond'un itfasından elde edilen gelir", "Tam mükellef bir A.Ş.'nin dağıttığı hisse senedi kâr payı", "2004'te ihraç edilmiş bir devlet tahvilinin faiz geliri", "2003'te iktisap edilmiş bir hisse senedinin 2026'da satışından doğan kazanç", "2020'de Türkiye'de ihraç edilmiş bir özel sektör tahvilinin alım satım kazancı"],
      d: 4,
      a: "Tevkifat dışında kalanlar: Hazine'nin **yurt dışında** ihraç ettiği kıymetlerin (Eurobond) gelirleri, **hisse senedi kâr payları**, 01.01.2006'dan **önce ihraç** edilen tahvil ve bonoların gelirleri (Geçici 67/9) ve 01.01.2006'dan **önce iktisap** edilen kıymetlerin gelirleri (Geçici 67/10). 2020'de Türkiye'de ihraç edilen ÖST'nin alım satım kazancı kapsamdadır.",
      k: "1013 resmi not s. 104-105"
    },
    {
      s: "Geçici 67 kapsamında alım satım işlemlerinde **tevkifat matrahı** belirlenirken hangi giderler dikkate alınır?",
      c: ["Yalnızca alış ve satışta ödenen komisyonlar ile BSMV; başka gider indirilemez", "Komisyon, BSMV, saklama ücreti, kiralık kasa ve yatırım danışmanlığı giderleri", "Yalnızca satışta ödenen komisyon; alıştaki komisyon maliyete eklenmez", "Hiçbir gider dikkate alınmaz; brüt satış-alış farkı esas alınır", "Komisyon ve BSMV ile ÜFE endekslemesi sonucu bulunan maliyet artışı"],
      d: 0,
      a: "Matrah, alış bedeli ile satış bedeli arasındaki farktır. Alış ve satışta ödenen **komisyonlar** ile **BSMV** dikkate alınır; bunların dışında **başka bir gider** indirilemez. İade edilen komisyonlar, **iadenin gerçekleştiği dönemin** matrahına eklenir.",
      k: "1013 resmi not s. 105"
    },
    {
      s: "Bay (A) bir hisseden sırasıyla 10.000 adet × 5 TL ve 5.000 adet × 4 TL almış, 6.000 adedini satmış, ardından 8.000 adet × 4,5 TL almış ve son olarak 12.000 adedi **60.000 TL**'ye satmıştır. FIFO'ya göre **son satışın** tevkifat matrahı nedir?",
      c: ["6.500 TL", "7.000 TL", "8.000 TL", "12.500 TL", "24.000 TL"],
      d: 0,
      a: "İlk satış 6.000 adedi 5 TL'lik partiden düşer; geriye 4.000 × 5, 5.000 × 4 ve 8.000 × 4,5 kalır. Son satışın FIFO maliyeti: (4.000 × 5) + (5.000 × 4) + (3.000 × 4,5) = 20.000 + 20.000 + 13.500 = **53.500 TL**. Matrah = 60.000 − 53.500 = **6.500 TL**. (8.000 TL, son girenlerin önce çıktığı varsayımıyla bulunur.)",
      k: "1013 resmi not s. 106"
    },
    {
      s: "Tevkifat matrahının hesabında **ödünç verilen** ve **teminat gösterilen** kıymetler maliyet açısından nasıl dikkate alınır?",
      c: ["İkisi de portföy dışında varsayılır", "İkisi de portföy içinde varsayılır", "Ödünç verilenler portföy dışında, teminat gösterilenler portföy içinde varsayılır", "Ödünç verilenler portföy içinde, teminat gösterilenler portföy dışında varsayılır", "İkisi de satılmış sayılır ve o tarihte ayrıca tevkifat yapılır"],
      d: 2,
      a: "Teminat gösterilen veya ödünç işlemine konu kıymetler müşteri portföyünde değerlendirilir; ancak **maliyet hesabında ödünç verilenler portföy dışında**, **teminat gösterilenler portföy içinde** varsayılır. Notun örneğinde maliyet 60 × 2 + 40 × 3 = 240 TL, matrah 400 − 240 = 160 TL'dir.",
      k: "1013 resmi not s. 106-107"
    },
    {
      s: "Bir yatırımcı 100.000 adet hisseyi 4 TL'den **açığa satmış**, sonra önce 100.000 adedi 3,80 TL'den, ardından 150.000 adedi 3,60 TL'den almıştır. Tevkifat matrahı nedir?",
      c: ["0 TL", "20.000 TL", "30.000 TL", "40.000 TL", "60.000 TL"],
      d: 1,
      a: "Açığa satışta matrah, **satıştan sonraki ilk alış** esas alınarak bulunur: 100.000 × 4 = 400.000 TL satış; ilk alış 100.000 × 3,80 = 380.000 TL. Matrah = 400.000 − 380.000 = **20.000 TL**.",
      k: "1013 resmi not s. 107"
    },
    {
      s: "Miras yoluyla edinilen ve borsada işlem gören hisse senetleri varis tarafından satılmıştır. Geçici 67 tevkifatında **alış tarihi ve alış bedeli** nasıl belirlenir?",
      c: ["Miras bırakanın hisseyi ilk satın aldığı tarih ve bedel esas alınır", "Alış bedeli sıfır kabul edilir; satış bedelinin tamamı matrahtır", "Mirasın paylaştırıldığı tarih ve o tarihteki nominal değer esas alınır", "Veraset ve intikal vergisi beyannamesinin verildiği tarih ve vergi tutarı esas alınır", "Ölüm tarihi alış tarihidir; alış bedeli o tarihteki borsa rayicidir"],
      d: 4,
      a: "VİV Kanunu md. 10 ve VUK md. 294 gereği borsadaki hisse ve tahviller **borsa rayici** ile değerlenir. Miras yoluyla gelen kıymetler **ölüm tarihinde** edinilmiş sayılır ve alış bedeli bu tarihteki **borsa rayici** (borsada kayıtlı değilse **emsal bedeli**) olur. Diğer bedelsiz intikallerde hukuki iktisap tarihi esas alınır.",
      k: "1013 resmi not s. 107-108"
    },
    {
      s: "Bay (A) 2.000 adet hisseyi 15.000 TL'ye almıştır. Şirket **sermaye yedeklerinden** %50 bedelsiz artırım yapmış ve Bay (A)'ya 1.000 adet hisse vermiştir. Bay (A) 2.000 adedi 16.000 TL'ye satarsa tevkifat matrahı nedir?",
      c: ["1.000 TL", "6.000 TL", "8.500 TL", "10.000 TL", "16.000 TL"],
      d: 1,
      a: "Sermaye yedeklerinden artırımda hisse başı alış bedeli = eski alış bedeli ÷ toplam hisse = 15.000 ÷ 3.000 = **5 TL**. Satılan 2.000 adedin maliyeti 10.000 TL; matrah = 16.000 − 10.000 = **6.000 TL**. (1.000 TL, maliyet eski hisse başına 7,5 TL alınırsa bulunur.)",
      k: "1013 resmi not s. 108"
    },
    {
      s: "Bayan (X) 1.000 adet hisseyi 10.000 TL'ye almıştır. Şirket %50 bedelli artırım yapmış, rüçhan hakkı kullanım fiyatı 1 TL'dir. Bayan (X) **rüçhan kuponunu satarsa**, elinde tutmaya devam ettiği hisselerin hisse başı maliyeti ne olur?",
      c: ["3 TL", "5 TL", "6 TL", "6,5 TL", "7 TL"],
      d: 4,
      a: "Kupon maliyeti = [(10.000 + 500) ÷ (1.000 + 500) − 1] × %50 = (7 − 1) × 0,5 = **3 TL**. Kupon maliyeti hissenin orijinal maliyetinden (10 TL) düşülür: elde kalan hissenin maliyeti 10 − 3 = **7 TL**.",
      k: "1013 resmi not s. 109"
    }
  ]
});
