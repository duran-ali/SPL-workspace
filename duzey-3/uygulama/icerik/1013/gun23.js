SPL.gun("1013", 23, {
  okuma: `
## Bugünün haritası
Tevkifat matrahının özel durumları: **kuponlu tahvilde işlemiş faiz** ve temiz fiyat, temiz fiyatın itfa bedelini aşması, **dövize endeksli** ve **yabancı para** kıymetler; ardından **vadeli işlem ve opsiyon** sözleşmelerinde tevkifatın zamanı, oranları (**Tablo 6**) ve forward ve opsiyon örnekleri.

1. Kuponlu tahvilde alış bedeli
2. Temiz fiyat itfa bedelini aşarsa
3. Dövize endeksli ve yabancı para kıymetler
4. Vadeli işlem ve opsiyon: matrah ve zaman
5. Oranlar ve Tablo 6
6. Forward örneği
7. Opsiyon örnekleri

---

## 1. Kuponlu tahvilde alış bedeli
> [!ezber] Kuponlu tahvil alınırken **işlemiş faiz** varsa, işlemiş faiz **kuponun alış bedeli**, **temiz fiyat** (sözleşme fiyatı − işlemiş faiz) ise **tahvilin alış bedeli** sayılır.

- **İşlemiş faiz** = ödenecek kupon faizi × (son kupon tarihinden valör tarihine kadar geçen gün ÷ kupon dönemi gün sayısı). Hesap BİST esaslarına göre yapılır; BİST'in açıkladığı tutarlar da kullanılabilir. (s. 109)

> [!bilgi] **Notun örneğinin mantığı (s. 110-111):** kupon 7.500 TL, kupon dönemi 182 gün, son kupondan valöre 99 gün → işlemiş faiz (99 ÷ 182) × 7.500 = **4.079,67 TL**. Kirli fiyat 103.000 TL ise temiz fiyat 98.920,33 TL.
> - İlk kuponda matrah = kupon − işlemiş faiz = 7.500 − 4.079,67 = **3.420,33 TL**
> - Aradaki kuponlarda matrah = kuponun tamamı (7.500 TL)
> - Son kupon + anapara: 7.500 + (100.000 − 98.920,33) = **8.579,67 TL**
> - Vadeden önce 102.000 TL'ye satılırsa: 102.000 − 98.920,33 = **3.079,67 TL**

> [!dikkat] Nottaki iki kuponlu tahvil örneğinde (s. 110-111) tarihler tutarsız: tahvilin vadesi 2014 (ikincisinde 2015) sonunda dolmasına rağmen alım 13/03/2015'te, satış 10/02/2016'da yapılıyor ve tablolardaki satış tarihleri metindekilerle uyuşmuyor. Hesap yöntemi doğru; tarihler sorulmuyor.

## 2. Temiz fiyat itfa bedelini aşarsa
Temiz fiyat itfa bedelini aşarsa **fazla kısım**, **kalan kuponlara eşit dağıtılarak** bunların maliyeti sayılır.

> [!bilgi] **Örnek (s. 111-112):** kirli fiyat 106.000 TL, işlemiş faiz 4.079,67 → temiz fiyat 101.920,33; nominalin üstü 1.920,33 TL; **4** kupon kaldığından kupon başına fazla ödeme **480,08 TL**.
> - İlk kupon: 7.500 − (4.079,67 + 480,08) = **2.940,25 TL**
> - Sonraki kuponlar: 7.500 − 480,08 = **7.019,92 TL**
> - İki kupon alındıktan sonra 102.000 TL'ye satış: 102.000 − (101.920,33 − 2 × 480,08) = **1.039,83 TL**

## 3. Dövize endeksli ve yabancı para kıymetler
> [!ezber] | Kıymet | Matrah |
> |---|---|
> | **Dövize, altına** veya başka değere **endeksli** | Alış ve satış bedelinin **işlem tarihindeki TL karşılıkları** |
> | **Yabancı para** cinsinden ihraç edilen | **Kur farkı dikkate alınmaz**: döviz cinsinden kazanç, satış tarihindeki kurla TL'ye çevrilir |
>
> Kur olarak işlem anında kullanılan kur, yoksa **TCMB döviz alış kuru** esas alınır. (s. 112)

> [!bilgi] **Örnek (s. 112):** 100.000 $'lık devlet tahvili alındı (kur 2,05), 101.000 $'a satıldı (kur 2,10). Kur farkı hesaba katılmaz: kazanç 1.000 $ × 2,10 = **2.100 TL**. Oran: tam ve dar mükellef **sermaye şirketlerinde %0**, diğer kurumsal ve bireysel yatırımcılarda **%10**.

## 4. Vadeli işlem ve opsiyon: matrah ve zaman
Geçici 67/14'e göre banka ve aracı kurumların taraf olduğu veya aracılık ettiği; para veya sermaye piyasası aracı, mal, kıymetli maden ve döviz üzerindeki vadeli işlem ve opsiyon sözleşmeleri **diğer sermaye piyasası aracı** sayılır.

> [!ezber] **Matrah:** sözleşmeden yararlanıldığı anda, dayanak kıymetin **piyasa fiyatına göre değeri** ile **işlem fiyatına göre değeri** arasındaki fark; tevkifat **sözleşmenin sona erdiği tarih** itibarıyla yapılır.
> - Kazancın bir kısmı sözleşme sürerken ödenirse tevkifat **gerekmez**; ama banka, sonradan doğacak verginin ödenmesini **güvenceye alacak** önlemleri alır.
> - **Birden fazla yıla** yayılan ve **dönemsel ödemeli** sözleşmelerde her ödeme döneminde lehdara yapılan ödemeden tevkifat yapılır; dönem zararları **takvim yılı aşılmamak** kaydıyla mahsup edilir. (s. 113)

- Komisyonlar ve BSMV matrahta dikkate alınır. (s. 114)

## 5. Oranlar ve Tablo 6
- VİOP'ta 31.12.2008'e kadar oran sıfırdı; 01.01.2009'dan %10 oldu. 2009/14580 sayılı BKK ile tam mükelleflerin **hisse senedi ve endeksine** dayalı sözleşmelerinde **%0**.
- **Tam ve dar mükellef kurumların** (Türkiye'de işyeri veya daimi temsilcisi olmayanlar hariç) **kendi aralarında** yaptıkları vadeli işlem ve opsiyon kazançlarında tevkifat **yapılmaz**. (s. 113)

> [!ezber] **Tablo 6 (hisse ve endeks dışı sözleşmeler):**
> | Yatırımcı | VİOP | Tezgâh üstü |
> |---|---|---|
> | Tam mükellef gerçek kişi | %10 | %10 |
> | Tam mükellef **sermaye şirketi** (SPK denetimindeki fonlar dahil) | **%0** | **Tabi değil** |
> | Diğer tam mükellef kurum | %10 | **Tabi değil** |
> | Dar mükellef gerçek kişi | %10 | %10 |
> | Dar mükellef sermaye şirketi ve fon benzerleri (işyeri yok, banka değil) | %0 | %0 |
> | Bunlar dışındaki dar mükellefler (işyeri yok, banka değil) | %10 | %10 |
> | Türkiye'de **işyeri veya daimi temsilcisi olan** dar mükellef kurum | %0 | **Tabi değil** |
> | Dar mükellef **banka ve benzeri finans kurumu** | %0 | **Tabi değil** |

- Banka ve benzeri finans kurumları, Türkiye'de işyeri olmasa da tezgâh üstü kazançlarda tevkifata tabi değildir; **diğer dar mükellef kurumlar** bunun için Türkiye'de **işyeri veya daimi temsilci** aracılığıyla faaliyet göstermelidir. (s. 114)

> [!dikkat] Not, 2009/14580 sayılı BKK'daki %0'ı s. 96'da "**MKYO hisse senetlerine** veya hisse senedi endekslerine", s. 113'te "**hisse senetlerine** veya hisse senedi endekslerine" dayalı sözleşmeler için anlatıyor. Endeks türevlerinde %0 iki sayfada da aynı; dayanak hisse türü sorulmuyor.

## 6. Forward örneği (s. 115)
> [!bilgi] Bay (A), 1.000.000 USD'yi 3 ay sonra **2,1500** forward kurdan almayı taahhüt eder. Vadede spot kur **2,1200** ise işlem **zararla** kapanır, tevkifat yoktur; zarar **takvim yılı aşılmamak** kaydıyla sonraki dönemlerdeki aynı tür kazançlardan mahsup edilir. Vadede spot kur **2,1600** olsaydı matrah 1.000.000 × (2,1600 − 2,1500) = **10.000 TL**.

## 7. Opsiyon örnekleri (s. 115-116)
> [!bilgi] **Opsiyon alan:** Bay (B), 2.000.000 USD için opsiyon kuru 2,0300, prim 20.000 USD (sözleşme günü kuru 2,1000 → **42.000 TL**).
> - Vadede spot 2,0100: hak kullanılmaz; ödenen prim **zarar** sayılır ve takvim yılı içinde aynı tür kazançlardan mahsup edilir.
> - Vadede spot 2,0700: matrah = 2.000.000 × (2,0700 − 2,0300) − 42.000 = 80.000 − 42.000 = **38.000 TL**.
>
> **Opsiyon satan:** Bay (C), 1.000.000 USD için %1 prim (10.000 USD, sözleşme günü kuru 1,5400 → **15.400 TL**) alır; banka hakkını kullanmazsa **alınan prim** kazançtır ve matrah **15.400 TL** olur.

"Spot kur", işleme taraf bankanın işlem anında kullandığı kur; yoksa TCMB döviz alış kurudur. (s. 117)
`,
  sorular: [
    {
      s: "Bir yatırımcı, 6 ayda bir 6.000 TL kupon ödeyen bir tahvili, son kupon tarihinden 91 gün sonra (kupon dönemi 182 gün) **101.000 TL** kirli fiyatla almıştır. İlk kupon ödemesinde tevkifat matrahı nedir?",
      c: ["3.000 TL", "4.000 TL", "6.000 TL", "8.000 TL", "9.000 TL"],
      d: 0,
      a: "İşlemiş faiz = 6.000 × (91 ÷ 182) = **3.000 TL**; bu tutar kuponun alış bedelidir. İlk kuponda matrah = kupon − işlemiş faiz = 6.000 − 3.000 = **3.000 TL**. (Temiz fiyat 101.000 − 3.000 = 98.000 TL tahvilin alış bedeli olur.)",
      k: "1013 resmi not s. 109-110"
    },
    {
      s: "Kuponlu bir tahvilin **temiz fiyatı itfa bedelini aşıyorsa**, aşan kısım tevkifat matrahında nasıl dikkate alınır?",
      c: ["Aşan kısım hiçbir şekilde dikkate alınmaz, tahvil itfa bedeliyle alınmış sayılır", "Aşan kısım ilk kupon ödemesinden tek seferde düşülür", "Aşan kısım kalan kuponlara eşit olarak dağıtılır ve her birinin maliyeti sayılır", "Aşan kısım yalnızca itfa anında anaparadan düşülür, kuponlara yansıtılmaz", "Aşan kısım zarar sayılır ve diğer menkul kıymet kazançlarından mahsup edilir"],
      d: 2,
      a: "Satın alma bedeli itfa bedeli ile işlemiş faizin üzerindeyse (temiz fiyat itfa bedelini aşarsa), **fazla kısım izleyen dönemlerin faiz kuponlarının maliyeti** sayılır. Notun örneğinde 1.920,33 TL'lik fazla ödeme **4 kupona** bölünür: kupon başına 480,08 TL; sonraki kuponlarda matrah 7.500 − 480,08 = 7.019,92 TL'dir.",
      k: "1013 resmi not s. 111-112"
    },
    {
      s: "Bir yatırımcı **döviz cinsinden** ihraç edilmiş bir devlet tahvilini 50.000 $'a (kur 28) alıp 51.000 $'a (kur 30) satmıştır. Tevkifat matrahı nedir?",
      c: ["28.000 TL", "30.000 TL", "100.000 TL", "130.000 TL", "1.530.000 TL"],
      d: 1,
      a: "Yabancı para cinsinden ihraç edilen kıymetlerde **kur farkı dikkate alınmaz**. Döviz cinsinden kazanç 51.000 − 50.000 = 1.000 $; satış tarihindeki kurla TL karşılığı 1.000 × 30 = **30.000 TL**. (130.000 TL, kur farkı da dahil edilirse bulunur.)",
      k: "1013 resmi not s. 112"
    },
    {
      s: "**Dövize veya altına endeksli** bir menkul kıymetin alım satımında tevkifat matrahı nasıl bulunur?",
      c: ["Alış ve satış bedellerinin işlem tarihlerindeki TL karşılıkları esas alınır", "Kur farkı dikkate alınmaz; döviz cinsinden kazanç alış tarihindeki kurla çevrilir", "Yalnızca nominal TL değer esas alınır, endeksleme etkisi matrahtan çıkarılır", "Matrah, satış tarihindeki TCMB efektif satış kuruyla hesaplanan değerdir", "Endeksli kıymetler Geçici 67 kapsamında olmadığından matrah hesaplanmaz"],
      d: 0,
      a: "Dövize, altına veya başka bir değere **endeksli** kıymetlerde alış ve satış bedeli olarak **işlem tarihindeki TL karşılıkları** esas alınır. **Yabancı para cinsinden ihraç edilen** kıymetlerde ise kur farkı dikkate alınmaz. Kur, işlem anında kullanılan kur; yoksa TCMB döviz alış kurudur.",
      k: "1013 resmi not s. 112"
    },
    {
      s: "Vadeli işlem ve opsiyon sözleşmelerinde Geçici 67 tevkifatı için aşağıdakilerden hangisi **yanlıştır**?",
      c: ["Matrah, dayanak kıymetin piyasa fiyatına göre değeri ile işlem fiyatına göre değeri arasındaki farktır", "Tevkifat kural olarak sözleşmenin sona erdiği tarih itibarıyla yapılır", "Kazancın bir kısmı sözleşme sürerken ödenirse, ödeme anında mutlaka tevkifat yapılır", "Birden fazla yıla yayılan dönemsel ödemeli sözleşmelerde her ödeme döneminde tevkifat yapılır", "Ödenen komisyonlar ve BSMV matrahın tespitinde dikkate alınır"],
      d: 2,
      a: "Kazancın bir kısmı sözleşme devam ederken lehdara ödenirse **tevkifat yapılması gerekmez**; ancak banka veya aracı kurum, sözleşme sonunda doğacak verginin ödenmesini **güvenceye alacak** önlemleri alır. Diğer ifadeler doğrudur.",
      k: "1013 resmi not s. 113-114"
    },
    {
      s: "Tablo 6'ya göre, Türkiye'de işyeri veya daimi temsilcisi **olmayan** dar mükellef bir **banka**nın tezgâh üstü (borsa dışı) bir döviz forward sözleşmesinden elde ettiği kazanç için tevkifat durumu nedir?",
      c: ["%10 tevkifata tabidir", "%15 tevkifata tabidir", "İşyeri olmadığı için %10, işyeri açarsa %0 tevkifata tabidir", "Tevkifata tabi değildir", "Yalnızca ÇVÖA bulunan ülkelerin bankaları için tevkifata tabi değildir"],
      d: 3,
      a: "Banka ve benzeri finans kurumlarınca elde edilen bu gelirler, Türkiye'de işyeri veya daimi temsilci aracılığıyla faaliyet göstermeseler dahi **tevkifata tabi değildir** (VİOP'ta %0). Diğer dar mükellef kurumların tevkifat dışında kalması için ise Türkiye'de **işyeri veya daimi temsilci** aracılığıyla faaliyet göstermeleri gerekir.",
      k: "1013 resmi not s. 114"
    },
    {
      s: "Bir gerçek kişi bankayla 500.000 USD'lik 3 ay vadeli **forward alım** sözleşmesi yapmıştır. İşlem anındaki spot kur 30,10, forward kur 30,00, vadedeki spot kur 30,40'tır. Tevkifat matrahı nedir?",
      c: ["0 TL", "50.000 TL", "150.000 TL", "180.000 TL", "200.000 TL"],
      d: 4,
      a: "Matrah = dayanak kıymetin piyasa fiyatına göre değeri (vadedeki spot kur) − işlem fiyatına göre değeri (forward kur) = 500.000 × (30,40 − 30,00) = **200.000 TL**. İşlem anındaki spot kur matrahı etkilemez (150.000 TL onunla bulunur). Vadedeki kur forward kurdan düşük olsaydı zarar olur, tevkifat yapılmazdı.",
      k: "1013 resmi not s. 113, 115"
    },
    {
      s: "Bir gerçek kişi, prim alarak bankaya döviz **alım opsiyonu satmıştır**. Vadede banka opsiyon hakkını **kullanmamıştır**. Bu kişi için tevkifat matrahı nedir?",
      c: ["Matrah sıfırdır; hak kullanılmadığı için kazanç doğmaz", "Alınan prim, sözleşme tarihindeki kurla TL'ye çevrilerek matrah olur", "Opsiyon kuru ile vadedeki spot kur arasındaki fark, sözleşme tutarıyla çarpılarak matrah olur", "Alınan prim, karşı tarafın zararı olduğu için satan açısından da zarar sayılır ve devreder", "Sözleşme tutarının %1'i oranında götürü bir matrah hesaplanır"],
      d: 1,
      a: "Opsiyon satan için hak kullanılmazsa, aldığı **opsiyon primi** sözleşmeden doğan **kazançtır** ve Geçici 67'ye göre tevkifata tabidir. Notun örneğinde 10.000 USD prim × 1,5400 (sözleşme günü kuru) = **15.400 TL** matrahtır. Opsiyon **alan** taraf için ise ödenen prim zarar sayılır.",
      k: "1013 resmi not s. 116"
    }
  ]
});
