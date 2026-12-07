SPL.gun("1013", 24, {
  okuma: `
## Bugünün haritası
Geçici 67'de **zararların mahsubu**: swap gibi dönemsel ödemeli türevlerde zarar aktarımı, **aynı tür kıymet** sınıflandırması, üç aylık dönem zararlarının **takvim yılı içinde** devri ve yıl sonunda kalan zararlar için **ihtiyari beyan**.

1. Swap örnekleri: dönemsel ödemelerde tevkifat ve zarar
2. Üç aylık dönemde konsolidasyon ve zarar devri
3. Aynı tür kıymet sınıflandırması
4. Sınıflar arasında mahsup yok: örnek
5. İhtiyari beyan: kim, neyi, nereye?
6. İhtiyari beyanda oran, mahsup ve iade
7. İhtiyari beyan örnekleri

---

## 1. Swap örnekleri (s. 117-120)
> [!bilgi] **Bay (D):** 10.000.000 USD borcunun değişken LIBOR faizine karşı **%5 sabit** faizli, 3 ayda bir ödemeli 1 yıllık swap. Her dönem sabit ödeme 125.000 USD.
> | Tarih | LIBOR | Değişken | Fark | Matrah |
> |---|---|---|---|---|
> | 15/04/2014 | %5,50 | 137.500 | +12.500 | 12.500 |
> | 15/07/2014 | %4,75 | 118.750 | −6.250 | 0 |
> | 15/10/2014 | %5,25 | 131.250 | +6.250 | 0 (önceki zarar mahsup) |
> | 15/01/2015 | %6,00 | 150.000 | +25.000 | 25.000 |
>
> Kazançlı dönemde banka, USD tutarı **işlem tarihindeki kurla** TL'ye çevirip tevkifat yapar; banka faizi karşı bankaya tam ödemek zorunda olduğundan stopajı **müşteriden ayrıca tahsil** eder.

- **Bay (E)** örneğinde (6 ayda bir ödeme, 2 yıl): ödemelerin çakıştığı tarihler itibarıyla **net kazanç** hesaplanır; ilk tarihte 204.000 TL kazançtan **%10** = 20.400 TL tevkifat yapılır. Sonraki zararlar izleyen üçer aylık dönemlere aktarılır; **takvim yılı sonunda kalan zarar** (44.500 TL) izleyen yıla **aktarılamaz**, yalnızca **ihtiyari beyanla** mahsup edilebilir.
- **Dar mükellef Bayan (F)** örneğinde ilk iki dönem zarar, sonraki iki dönemde 38.925 TL ve 80.100 TL kazanç üzerinden **%10** tevkifat yapılır.

## 2. Üç aylık dönemde konsolidasyon ve zarar devri
> [!ezber] Geçici 67/1: üç aylık dönemde **aynı tür** kıymetle ilgili birden fazla alım satım **tek işlem** gibi konsolide edilir.
> - Bir kısım işlemler zararlı olduğu için **fazla kesilen vergi**, **müşterinin hesabına aktarılır**.
> - Dönem sonucu **zarar** ise zarar, **takvim yılı aşılmamak** kaydıyla **izleyen üç aylık döneme** devredilir.
> - Takvim yılının **son üç aylık** döneminde oluşan zarar **izleyen döneme aktarılamaz**. (s. 120)

## 3. Aynı tür kıymet sınıflandırması
> [!ezber] 1. **Sabit getirili** menkul kıymetler
> 2. **Değişken getirili** menkul kıymetler
> 3. **Diğer** sermaye piyasası araçları
> 4. **Yatırım fonu katılma belgeleri** ve **yatırım ortaklığı hisse senetleri**

- Sınıflandırmada **dövize, altına veya başka değere endeksli** olma niteliği **göz ardı** edilir; temel getiri türüne bakılır. Değişken faizli veya dövize endeksli **tahviller** de **sabit getirili** sayılır.
- Menkul kıymete dayalı vadeli işlem ve opsiyonlar, **dayanak kıymetin** sınıfına; menkul kıymete bağlı **olmayan** türevler **"diğer"** sınıfına girer. (s. 120, 128-129)

> [!dikkat] Not, sınıf sayısını farklı anlatıyor: s. 120'de dört sınıf sayılırken s. 128'de Tebliğ'in **üç sınıf** ihdas ettiği ve **yatırım fonu katılma belgelerinin ayrı bir sınıf** olarak değerlendirildiği yazıyor. Ayrıca s. 154'teki (2.12) listede üçüncü sınıf "diğer sermaye piyasası araçları" değil **"vadeli işlem ve opsiyon sözleşmeleri"** olarak adlandırılıyor. Bu yüzden "kaç sınıf" ve üçüncü sınıfın adı sorulmuyor.

## 4. Sınıflar arasında mahsup yok (s. 121)
> [!bilgi] Bay (A)'nın 2015 ilk çeyreği: hisse senetlerinden net **17.000 TL** kâr (22.000 − 5.000), **MKYO** hisselerinden **5.000 TL** kâr, DİBS ve Hazine bonosundan **15.000 TL** zarar.
> - Hisse senetleri ile MKYO hisseleri **farklı türdür**: kârları birlikte konsolide edilmez.
> - Tahvil zararı **hisse kârından düşülemez**; takvim yılı içinde sonraki çeyreklerdeki **tahvil** kazançlarından mahsup edilebilir.
> - Hisselerde işlem bazında %0 tevkifat yapılır; fazla kesilen vergi müşteriye aktarılır.
> - Alım satım zararı **itfa gelirlerine** mahsup edilemez.

## 5. İhtiyari beyan: kim, neyi, nereye?
Geçici 67/7: tevkifata tabi kazançlar için gerçek kişiler yıllık veya münferit beyanname **vermez**. Geçici 67/11: dar mükellefler dahil, bu kazançlar için **takvim yılı itibarıyla ihtiyari** yıllık beyanname verilebilir.

> [!ezber] - **Kim?** Yalnızca **tam veya dar mükellef gerçek kişiler**.
> - **Neyi?** Yalnızca Geçici 67 kapsamındaki kıymetlerin **elden çıkarılmasından** doğan kazançlar; **faiz ve itfa gelirleri beyan edilemez**. Türevlerde yalnızca **alım satımdan** doğan kâr/zarar "diğer SPK araçları" sınıfında beyan edilir.
> - **Neden?** Aynı tür kıymetlerde **yıl içindeki zararların tamamını** mahsup edebilmek için.
> - **Nereye?** Tam mükellefler **ikametgâhlarının** bağlı olduğu, zaten mükellef olanlar **bağlı oldukları** vergi dairesine; dar mükellefler **İstanbul VDB Boğaziçi Vergi Dairesi**ne.
> - **Ne zaman?** GVK md. 92'deki sürede (izleyen yılın mart ayı); ödenecek vergi **mart ve temmuz**da iki eşit taksitte. (s. 121-122)

- Dolayısıyla tam mükellef gerçek kişinin yıllık, dar mükellef gerçek kişinin münferit beyanname vermesini 7. fıkra engeller; ihtiyari beyan bu kişiler içindir. (s. 122)

## 6. Oran, mahsup ve iade
- Beyan edilen gelire ilk düzenlemede **%15** tek oran uygulanıyordu; **23.07.2006**'dan itibaren **%10**; **14.11.2008**'den itibaren **MKYO dışındaki hisse senetlerinde %0**.
- Yıl içinde tevkif edilen vergiler beyannamenin "Yıl İçinde Tevkif Edilen Vergiler" satırında **mahsup** edilir; mahsup edilemeyen kısım genel hükümlere göre (252 Seri No.lu GV Tebliği) **red ve iade** edilir. Mahsup ve iade için tevkif edilen verginin **beyannameye dahil edilen kazançlara** ait olması şarttır.

> [!ezber] Beyan yoluyla da mahsup edilemeyen zararlar **başka gelir unsurlarına** mahsup edilemez ve **izleyen yıllara devredilemez**. (s. 122-124)

> [!dikkat] s. 123'te ihtiyari beyan oranının 23/07/2006'dan itibaren %10 olduğu söylendikten sonra, yarım kalmış bir parantezde 9487 sayılı CBK ile %15 ve 10041 sayılı CBK ile %17,5'ten söz ediliyor; bunların ihtiyari beyana nasıl uygulandığı açık değil. Güncel ihtiyari beyan oranı sorulmuyor.

## 7. İhtiyari beyan örnekleri (s. 123-124)
> [!bilgi] **Örnek 1 (2006):** Hisse senedi kâr/zararları: şubat +100, nisan +50 (oran %15); ağustos +150, ekim −100 (oran %10). Tahvil: mart +200, mayıs −150 (%15); eylül −100, kasım −100 (%10).
> | Tür | Beyan edilen | Hesaplanan vergi | Yıl içi tevkifat | İade |
> |---|---|---|---|---|
> | Hisse | 150 (öncesi) + 50 (sonrası) | 150 × %15 + 50 × %10 = 27,5 | 37,5 | **10** |
> | Tahvil | Net zarar (200 − 350) | 0 | 30 | **30** |

> [!bilgi] **Örnek 2:** Hisse: +180, +50 (öncesi), +100, −100 (sonrası) → 230 × %15 = 34,5; tevkif 44,5; iade **10**. Tahvil: +200, −150 (öncesi), −100, +100 (sonrası) → 50 × %15 = 7,5; tevkif 30; iade **22,5**.
`,
  sorular: [
    {
      s: "Takvim yılına yayılan dönemsel ödemeli bir swap sözleşmesinde, yılın son tevkifat döneminde **zarar** kalmıştır. Bu zarar için hangisi doğrudur?",
      c: ["İzleyen takvim yılının ilk üç aylık dönemine aktarılarak aynı tür kazançlardan mahsup edilir", "Banka tarafından müşteriye nakden iade edilir", "İzleyen yıllara sınırsız olarak devredilir", "İzleyen yıla aktarılamaz; ancak ihtiyari beyan yoluyla mahsup edilebilir", "Bay (E)'nin diğer gelir unsurlarındaki kazançlarından mahsup edilir"],
      d: 3,
      a: "Zararlar **takvim yılı aşılmamak** kaydıyla izleyen üçer aylık dönemlere aktarılır. Notun Bay (E) örneğinde yıl sonunda kalan 44.500 TL zarar **izleyen takvim yılına aktarılamaz**; ancak **ihtiyari beyan** yoluyla mahsup edilebilir.",
      k: "1013 resmi not s. 119"
    },
    {
      s: "Geçici 67'de zarar mahsubu için yapılan **aynı tür kıymet** sınıflandırmasında **dövize endeksli, değişken faizli bir tahvil** hangi sınıfta yer alır?",
      c: ["Değişken getirili menkul kıymetler", "Diğer sermaye piyasası araçları", "Yatırım fonu katılma belgeleri", "Sınıflandırma dışında kalır", "Sabit getirili menkul kıymetler"],
      d: 4,
      a: "Sınıflandırmada **dövize, altına veya başka bir değere endeksli olma** niteliği göz ardı edilir; temel getiri türüne bakılır. Literatürde sabit getirili sayılan **tahvil ve bonolar**, değişken faizli veya dövize endeksli olsalar da **sabit getirili** menkul kıymetler sınıfındadır.",
      k: "1013 resmi not s. 120, 129"
    },
    {
      s: "Bir yatırımcının aynı üç aylık dönemde hisse senetlerinden net 17.000 TL kârı, MKYO hisselerinden 5.000 TL kârı ve Hazine bonosu/DİBS alım satımından 15.000 TL zararı vardır. Hangisi doğrudur?",
      c: ["Tüm kâr ve zararlar konsolide edilir; net 7.000 TL üzerinden tevkifat yapılır", "Tahvil zararı hisse kârından düşülür, MKYO kârı ise ayrıca ve tek başına vergilendirilir", "Hisse ve MKYO kârları birleştirilir, tahvil zararı bu toplamdan düşülür", "Türler arası mahsup yok; tahvil zararı yıl içi sonraki tahvil kazancından düşülür", "Tahvil zararı aynı çeyrekteki itfa gelirlerinden mahsup edilir, kalan kısmı yıl sonuna devreder"],
      d: 3,
      a: "Hisse senetleri (değişken getirili), MKYO hisseleri (yatırım ortaklığı sınıfı) ve tahvil/bonolar (sabit getirili) **farklı türdür**; aralarında konsolidasyon ve zarar mahsubu yapılamaz. Tahvil zararı, **takvim yılı aşılmamak** şartıyla izleyen çeyreklerdeki **tahvil/bono alım satım** kazançlarından düşülebilir. Alım satım zararı itfa gelirlerine de mahsup edilemez.",
      k: "1013 resmi not s. 121"
    },
    {
      s: "Geçici 67 kapsamında aynı tür kıymetlerden oluşan zarar, takvim yılının **son üç aylık döneminde** (ekim-aralık) ortaya çıkmıştır. Hangisi doğrudur?",
      c: ["Zarar izleyen yılın ilk çeyreğine devredilir", "Zarar izleyen döneme aktarılamaz", "Zarar banka tarafından yatırımcıya nakden ödenir", "Zarar en fazla beş yıl süreyle devredilebilir", "Zarar diğer sınıflardaki kazançlardan mahsup edilir"],
      d: 1,
      a: "Üç aylık dönem zararı **takvim yılı aşılmamak** kaydıyla izleyen üç aylık döneme devredilebilir; **son üç aylık dönemde** oluşan zararın izleyen döneme aktarılması **mümkün değildir**. Bu zarar için ancak ihtiyari beyan yolu kullanılabilir.",
      k: "1013 resmi not s. 120"
    },
    {
      s: "Geçici 67/11'e göre **ihtiyari beyan** için aşağıdakilerden hangisi doğrudur?",
      c: ["Kurumlar da dahil tüm mükellefler faiz, itfa ve alım satım gelirlerini ihtiyari olarak beyan edebilir", "Yalnızca tam mükellef gerçek kişiler, yalnızca faiz gelirleri için ihtiyari beyanda bulunabilir", "Tam ve dar mükellef gerçek kişiler verebilir; yalnızca elden çıkarma kazançları beyan edilir", "Yalnızca dar mükellefler, tüm menkul kıymet gelirleri için münferit beyannameyle ihtiyari beyanda bulunabilir", "Gerçek kişiler beyan eder; mahsup edilemeyen zararlar izleyen beş yıla devredilebilir"],
      d: 2,
      a: "İhtiyari beyan yalnızca **tam veya dar mükellef gerçek kişiler** tarafından, Geçici 67 kapsamındaki kıymetlerin **elden çıkarılmasından** doğan kazançlar için verilebilir; **faiz ve itfa gelirlerinin beyanı söz konusu değildir**. Mahsup edilemeyen zararlar izleyen yıllara devredilmez.",
      k: "1013 resmi not s. 122"
    },
    {
      s: "**Dar mükellef** bir gerçek kişi Geçici 67/11'e göre ihtiyari beyanda bulunacaksa beyannamesini hangi vergi dairesine verir?",
      c: ["İşlemi yapan bankanın genel müdürlüğünün bağlı olduğu vergi dairesine", "Ankara Vergi Dairesi Başkanlığı Başkent Vergi Dairesi'ne", "Türkiye'de en son işlem yaptığı aracı kurumun bulunduğu yer vergi dairesine", "Kendi ülkesindeki Türk konsolosluğu aracılığıyla Gelir İdaresi Başkanlığına", "İstanbul Vergi Dairesi Başkanlığı Boğaziçi Vergi Dairesi Müdürlüğü'ne"],
      d: 4,
      a: "İhtiyari beyan, tam mükelleflerce **ikametgâhlarının** bulunduğu yer vergi dairesine (zaten mükellef olanlarca bağlı oldukları vergi dairesine), **dar mükellef gerçek kişilerce** ise **İstanbul Vergi Dairesi Başkanlığı Boğaziçi Vergi Dairesi Müdürlüğü**'ne yapılır.",
      k: "1013 resmi not s. 122"
    },
    {
      s: "Nottaki ilk ihtiyari beyan örneğinde Bay (A)'nın 2006'daki **tahvil** işlemleri: mart +200, mayıs −150, eylül −100, kasım −100 TL; yıl içinde tahviller için 30 TL tevkif edilmiştir. İhtiyari beyanda tahviller için **iade** tutarı nedir?",
      c: ["0 TL", "7,5 TL", "15 TL", "22,5 TL", "30 TL"],
      d: 4,
      a: "İhtiyari beyanda aynı tür kıymetlerin yıl içindeki zararlarının **tamamı** mahsup edilir: 200 − 150 − 100 − 100 = **−150 TL**; vergiye tabi kazanç yoktur, hesaplanan vergi 0'dır. Yıl içinde tevkif edilen **30 TL**'nin tamamı iade edilir.",
      k: "1013 resmi not s. 123-124"
    },
    {
      s: "İhtiyari beyanda bulunulmasına rağmen **mahsup edilemeyen** alım satım zararları için hangisi doğrudur?",
      c: ["Başka gelir unsurlarındaki kazançlardan mahsup edilir", "Başka gelirlere mahsup edilemez, izleyen yıllara da devredilemez", "İzleyen beş yıla devredilerek aynı tür kazançlardan mahsup edilir", "İzleyen yılın ilk üç aylık tevkifat dönemine aktarılır", "Bankaca, yıl içinde tevkif edilen vergiden mahsup edilerek nakden müşteriye ödenir"],
      d: 1,
      a: "Beyan yoluyla mahsup edilemeyen zararların **başka gelir unsurlarındaki** kazançlara mahsubu yapılamaz; **ertesi yıllara devredilmesi** de söz konusu değildir (Geçici 67/11).",
      k: "1013 resmi not s. 122-123"
    }
  ]
});
