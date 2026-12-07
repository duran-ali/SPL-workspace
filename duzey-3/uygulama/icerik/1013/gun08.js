SPL.gun("1013", 8, {
  okuma: `
## Bugünün haritası
**Türev ürünlerden** elde edilen kurum kazancının ne zaman ve nasıl kazanca dahil edileceği (forward, swap, opsiyon, VİOP, varant), **dar mükellef kurumların türev kazançlarında vergi kesintisi** ve **zarar mahsubu**.

1. Forward işlemleri
2. Para swapı ve faiz swapı
3. Opsiyon primi ve tezgâh üstü opsiyonlar
4. VİOP işlemleri ve aracı kuruluş varantları
5. Dar mükellef kurumların türev kazançlarında kesinti
6. Zarar mahsubu

---

## 1. Forward işlemleri
**Forward:** taraflardan birinin dayanak varlığı sözleşmedeki fiyattan gelecekteki bir tarihte almasını, diğerinin satmasını şart koşan sözleşme.

> [!ezber] Forward bir **taahhüt** niteliğindedir; gelir sözleşmenin **sonuçlanmasıyla** elde edilir. Vadeye kadar yapılan değerlemeler (**reeskont**) kurum kazancıyla **ilişkilendirilmez**; kâr veya zarar **vade sonunda** tespit edilir. Sözleşme vadeden önce **bozulursa** kâr veya zarar **bozulma tarihinde** kazanca dahil edilir.

> [!bilgi] **Notlardaki örnek:** 3 ay vadeli 1.000.000 USD forward alım; sözleşme kuru 1,4890, vadede spot kur 1,5268. Kazanç = 1.000.000 × (1,5268 − 1,4890) = **37.800 TL**; vade tarihinde kurum kazancına dahil edilir.

## 2. Swap işlemleri
**Swap:** iki tarafın belli bir süre içinde farklı faiz ödemelerini ve/veya farklı para birimlerini karşılıklı değiştirdiği takas sözleşmesi.

- **Para swapı:** önceden anlaşılan oran ve koşullarla belli miktarda paranın değiştirilmesi. Elde etme **vadede** gerçekleşir; vadeye kadar yapılan değerlemeler kazançla ilişkilendirilmez.

> [!bilgi] **Notlardaki örnek:** (A) Kurumu işlem tarihinde (spot bacak) 20.000.000 USD'yi 1,5112 kurundan **30.224.000 TL** ödeyerek alır; vadede (forward bacak) 20.000.000 USD'yi sözleşme kuru 1,5220 ile verip **30.440.000 TL** alır. Spot bacakta bankanın döviz satış kâr/zararı hemen kazanca girer. Vadede (A) lehine doğan **216.000 TL** kazanç vade tarihinde kazanca dahil edilir; bankanın 216.000 TL zararı da aynı tarihte dikkate alınır.

- **Faiz swapı:** gösterge bir anapara üzerinden farklı faiz esaslarına göre hesaplanan faizlerin değiştirilmesi; aynı para birimindeki borçların yalnızca **faiz ödemelerinin yapısı** değişir, **anapara değişimi olmaz**.

## 3. Opsiyon sözleşmeleri
**Opsiyon:** belli miktardaki varlığı belli bir fiyattan gelecekte belli bir tarihte **alma veya satma hakkı** veren sözleşme. **Opsiyon primi**, hakkı alanın hakkı satana yaptığı ödemedir.

> [!ezber] | Taraf | Opsiyon primi ne zaman dikkate alınır? |
> |---|---|
> | Hakkı **satan** (primi alan) | Tahakkuk esası gereği **sözleşmenin düzenlendiği tarihte** **gelir** yazılır |
> | Hakkı **satın alan** (primi ödeyen) | Kazancın kesinleştiği tarihte, yani **opsiyonun kullanıldığı veya sözleşmenin sona erdiği tarihte** **gider** yazılır |

- **Tezgâh üstü** opsiyonlarda elde etme **hakkın kullanılmasıyla** gerçekleşir; o tarihe kadarki değerlemeler kazançla ilişkilendirilmez. Teslimatsız **nakdi uzlaşmayla** sonlanırsa kâr veya zarar kazanca dahil edilir.

## 4. VİOP işlemleri ve aracı kuruluş varantları
**VUK md. 289:** bu bölümde yazılı olmayan veya kendi ölçüleriyle değerlenemeyen iktisadi kıymetlerden bina ve arazi **vergi değeriyle**; diğerleri varsa **borsa rayici**, yoksa **mukayyet değer**, o da yoksa **emsal bedeliyle** değerlenir.

> [!ezber] **Vadeli İşlem ve Opsiyon Piyasası (VİOP) sözleşmeleri** VUK md. 289'a göre **borsa rayiciyle** değerlenir; değerleme günündeki **uzlaşma fiyatına** göre oluşan fark kurum kazancıyla **ilişkilendirilir** (forward ve tezgâh üstü işlemlerden farkı budur).

- **Ters pozisyonla kapatmada** gerçekleşen kâr veya zarar kazanca dahil edilir.
- Vadede **nakit uzlaşmada** kâr veya zarar kazanca dahil edilir.
- **Teslimatla** sonuçlanırsa işlem alım satımdan farksızdır; varlıklar vade tarihinde sözleşmedeki birim değer üzerinden kayda alınır.
- Teminat hesaplarındaki nakdi teminatların **Takasbank** tarafından nemalandırılmasından doğan gelirler de genel hükümlere göre kazanca dahil edilir.
- **Aracı kuruluş varantı:** sahibine dayanak varlığı veya göstergeyi önceden belirlenen fiyattan belli bir tarihte veya tarihe kadar alma ya da satma hakkı veren, **aracı kurumlarca ihraç edilen** menkul kıymet niteliğinde araç; opsiyonun **menkul kıymetleştirilmiş** bir çeşidi kabul edilir. Varant gelirleri kurum kazancına dahil edilir.

## 5. Dar mükellef kurumların türev kazançlarında kesinti
Türkiye'de **işyeri ve daimi temsilcisi olmayan** dar mükellef kurumlar için (KVK md. 30):

> [!ezber] | Türev işlem | Kazancın niteliği | KVK md. 30 kesintisi |
> |---|---|---|
> | Forward | Ticari kazanç | **Yapılmaz** |
> | Para swapı | Ticari kazanç | **Yapılmaz** |
> | **Faiz swapı** | **Alacak faizi** | **Yapılır** (md. 30/1-ç) |
> | Tezgâh üstü opsiyon ve opsiyon primi | Ticari kazanç | **Yapılmaz** |
> | Aracı kuruluş varantı | Ticari kazanç | **Yapılmaz** |
> | **VİOP** vadeli işlem ve opsiyon | GVK **geçici 67/1** kapsamında kesintiye tabi | KVK md. 30'a göre **ayrıca yapılmaz**; özel beyanname ile beyan söz konusu olmayabilir |

## 6. Zarar mahsubu (KVK md. 9)
KV beyannamesinde her yılın tutarı **ayrı ayrı** gösterilmek şartıyla şu zararlar indirilir:

> [!ezber] **Geçmiş yıl zararları:** **beş yıldan fazla nakledilmemek** şartıyla. **Yurt dışı faaliyet zararları** da (Türkiye'de istisna olan kazançlarla ilgili olanlar hariç) **beş yıldan fazla nakledilmemek** şartıyla indirilir.

- **Devralınan kurumun** zararları (devir tarihindeki öz sermayesini aşmayan kısım) ve **tam bölünmede** bölünen kurumun zararları (devralınan öz sermaye tutarını aşmayan, devralınan kıymetle orantılı kısım) için ek şartlar: **son beş yılın** KV beyannamelerinin kanuni süresinde verilmiş olması ve devralınan kurumun faaliyetine devir veya bölünme döneminden itibaren **en az beş yıl** devam edilmesi. İhlal hâlinde **vergi ziyaı** doğmuş sayılır.
- **Yurt dışı zararların** indirimi için: faaliyet ülkesindeki vergi matrahlarının (zarar dahil) her yıl o ülkede **yetkili denetim kuruluşlarınca rapora bağlanması** ve raporun aslı ile tercümesinin Türkiye'deki vergi dairesine verilmesi. Raporun ekindeki beyanlar, bilanço ve gelir tablosu o ülkenin yetkili mali makamlarınca **onaylanmalıdır**.
- O ülkede denetim kuruluşu yoksa, her yılın beyannamesinin yetkili makamlardan alınan örneğinin **Türk elçilik veya konsolosluğuna** (yoksa Türk menfaatlerini koruyan ülke temsilciliğine) onaylatılıp aslı ve tercümesinin verilmesi yeterlidir.
- Türkiye'de indirilen yurt dışı zarar ilgili ülkede de mahsup edilirse, Türkiye'deki beyannameye dahil edilecek yurt dışı kazanç **mahsuptan önceki** tutardır.
`,
  sorular: [
    {
      s: "Bir kurumun bankayla yaptığı **forward** döviz alım sözleşmesinde, vadeye kadar dönem sonlarında yapılan değerlemeler (reeskont) için doğru uygulama hangisidir?",
      c: ["Her geçici vergi döneminde değerleme farkı kazanca dahil edilir", "Kazançla ilişkilendirilmez; kâr veya zarar vadede tespit edilir", "Yalnızca zarar çıkan dönemlerde değerleme farkı gider yazılır", "Borsa rayiciyle değerlenip oluşan fark kazanca alınır", "Sözleşme tarihinde tahmini kâr tutarı gelir yazılır"],
      d: 1,
      a: "Forward işlemi bir **taahhüt** niteliğindedir ve gelir sözleşmenin sonuçlanmasıyla elde edilir. Bu yüzden vadeye kadarki değerlemeler kurum kazancıyla **ilişkilendirilmez**; kâr veya zarar **vade sonunda** tespit edilir. Vadeden önce bozulursa bozulma tarihinde dikkate alınır.",
      k: "1013 resmi not s. 34-35"
    },
    {
      s: "Notlardaki örnekte 1.000.000 USD tutarındaki forward alım sözleşmesinin kuru **1,4890**, vadedeki spot kur **1,5268**'dir. Kurum lehine doğan kazanç ne kadardır?",
      c: ["3.780 TL", "37.800 TL", "378.000 TL", "1.489.000 TL", "1.526.800 TL"],
      d: 1,
      a: "Kazanç = 1.000.000 USD × (1,5268 − 1,4890) = 1.000.000 × 0,0378 = **37.800 TL**. Bu tutar vade tarihinde kurum kazancına dahil edilir.",
      k: "1013 resmi not s. 34-35"
    },
    {
      s: "**Faiz swapını** diğer swap türlerinden ayıran özellik hangisidir?",
      c: ["Farklı para birimlerindeki anaparalar karşılıklı değiştirilir", "Yalnızca organize borsada işlem görebilen bir sözleşmedir", "Yalnızca faiz ödemelerinin yapısı değişir, anapara değişmez", "Vadede dayanak varlığın fiziki teslimatıyla sonuçlanır", "Hakkı satın alan taraf karşı tarafa prim öder"],
      d: 2,
      a: "Faiz swapında gösterge bir anapara üzerinden farklı faiz esaslarına göre hesaplanan faizler değiştirilir; aynı para birimindeki borçların **yalnızca faiz ödemelerinin yapısı** değişir, **anapara değişimi gerçekleşmez**. Para swapında ise farklı para birimleri değiştirilir.",
      k: "1013 resmi not s. 36"
    },
    {
      s: "Kurumlar vergisi mükellefi açısından **opsiyon primini alan (hakkı satan)** taraf bu primi ne zaman gelir yazar?",
      c: ["Opsiyonun kullanıldığı tarihte", "Sözleşmenin sona erdiği tarihte", "Primin tahsil edildiği yılın sonunda", "Sözleşmenin düzenlendiği tarihte", "Opsiyonun dayanak varlığı teslim edildiğinde"],
      d: 3,
      a: "Tahakkuk esası gereği opsiyon primi, hakkı satan tarafça **sözleşmenin düzenlendiği tarihte** kesinleştiğinden bu tarihte gelir yazılır. Primi ödeyen taraf ise opsiyonun kullanıldığı veya sözleşmenin sona erdiği tarihte gider yazar.",
      k: "1013 resmi not s. 36"
    },
    {
      s: "Vadeli İşlem ve Opsiyon Piyasasında açık pozisyonu bulunan bir kurum, dönem sonunda bu sözleşmeleri nasıl değerler?",
      c: ["Maliyet bedeliyle değerler, vadeye kadar fark oluşmaz", "Değerlemeyi vade sonuna kadar erteler, kazanca almaz", "Mukayyet değerle değerler, farkı pasifte tutar", "Borsa rayiciyle değerler; fark kazançla ilişkilendirilir", "Emsal bedeliyle değerler ve farkı özel fona alır"],
      d: 3,
      a: "VİOP sözleşmeleri **VUK md. 289** uyarınca **borsa rayici** ile değerlenir; değerleme günündeki **uzlaşma fiyatına** göre oluşan fark kurum kazancıyla ilişkilendirilir. Forward ve tezgâh üstü opsiyonlarda ise vadeye kadarki değerlemeler kazançla ilişkilendirilmez.",
      k: "1013 resmi not s. 36"
    },
    {
      s: "Türkiye'de işyeri ve daimi temsilcisi olmayan dar mükellef bir kurumun aşağıdaki türev kazançlarından hangisi **KVK md. 30 uyarınca vergi kesintisine tabidir**?",
      c: ["Forward işlemlerinden elde edilen kazanç", "Para swapından elde edilen kazanç", "Faiz swapından elde edilen kazanç", "Tezgâh üstü opsiyon priminden elde edilen kazanç", "Aracı kuruluş varantından elde edilen kazanç"],
      d: 2,
      a: "Dar mükellef kurumların **faiz swapı** kazancı **alacak faizi** sayılır ve KVK md. 30/1-ç gereği kesintiyle vergilenir. Forward, para swapı, tezgâh üstü opsiyon ve aracı kuruluş varantı kazançları **ticari kazanç** sayıldığından KVK md. 30 kesintisi yapılmaz.",
      k: "1013 resmi not s. 37"
    },
    {
      s: "Kurumlar vergisinde **geçmiş yıl zararları** en fazla kaç yıl nakledilebilir?",
      c: ["3 yıl", "4 yıl", "5 yıl", "7 yıl", "10 yıl"],
      d: 2,
      a: "KV beyannamesinde her yılın tutarı ayrı ayrı gösterilmek şartıyla geçmiş yıl zararları **beş yıldan fazla nakledilmemek** şartıyla indirilir. Yurt dışı faaliyet zararları için de beş yıl sınırı geçerlidir.",
      k: "1013 resmi not s. 37"
    },
    {
      s: "Devralınan bir kurumun zararlarının devralan kurumda indirilebilmesi için aranan **ek şartlardan** biri hangisidir?",
      c: ["Devralınan kurumun faaliyetine en az beş yıl devam edilmesi", "Devralan kurumun halka açık olması", "Zararın yurt dışı denetim raporuna bağlanması", "Devrin SPK onayına sunulması", "Devralınan kurumun son beş yılda en az %25 kâr payı dağıtmış olması"],
      d: 0,
      a: "Devralınan kurumların (devir tarihindeki öz sermayeyi aşmayan) zararlarının indirilmesi için **son beş yılın KV beyannamelerinin kanuni süresinde verilmiş olması** ve devralınan kurumun faaliyetine devir döneminden itibaren **en az beş yıl devam edilmesi** gerekir. İhlalde vergi ziyaı doğmuş sayılır.",
      k: "1013 resmi not s. 37"
    }
  ]
});
