SPL.gun("1009", 28, {
  okuma: `
## Bugünün haritası
Son bölümün ilk günü: **tahvil**. Önce tahvil yatırımının **riskleri**, sonra tahvilin **değeri**, üç **verim kavramı** (nominal, cari, vadeye kadar) ve **alım-satım kararı**; en sonda yıllık, altı aylık ve **birikmiş faizli** değerleme örnekleri.

1. Menkul kıymet ve tahvil
2. Tahvil yatırımında riskler
3. Tahvil değeri
4. Verim kavramları ve karar tablosu
5. Örnekler: yıllık, altı aylık, araya düşen tarih

---

## 1. Menkul kıymet ve tahvil
- **Menkul kıymet:** ortaklık ya da alacaklılık sağlayan, belli bir tutarı temsil eden, yatırım aracı olarak kullanılan, dönemsel gelir getiren, **misli** nitelikte, **seri** halinde çıkarılan, **itibari değeri** olan kıymetli evrak.
- **Tahvil** ve **bono**, **sabit getirili menkul kıymet** olarak da anılır. Getiri çoğunlukla sabittir, ama getirisi pazar faizine veya enflasyona bağlı olanlar da vardır. Gerçekleşen getiri de çoğu zaman öngörülenden farklı çıkar.
- Sabit getirililer dünyada **toplam piyasa değeri** bakımından diğer araçların önündedir; risk ve verimleri genellikle hisse senedininkinden **düşüktür**.
- **Tahvil** uzun vadeli borçlanma aracıdır: **dönemsel faiz** + **vade sonunda anapara**. Faiz yıllık olabileceği gibi 6 ya da 3 ayda bir de ödenebilir.
- **Devlet** tahvili ve **özel sektör** tahvili olarak ikiye ayrılır. Ülkemizde vadeler **2 yıldan** başlar; özel sektörde **7 yıla**, devlette daha uzun vadelere çıkar. Gelişmiş ekonomilerde 20-30 yıl ve daha uzun vadeler de vardır.

## 2. Tahvil yatırımında riskler
> [!ezber] **Altı risk**
> anapara ve faizin **ödenmeme** riski, **faiz oranı** riski, **enflasyon** riski, **vade** riski, **likidite** riski ve **erken itfa (call)** riski.

- **Ödenmeme riski:** ihraççının mali durumu bozulursa ödemeler aksayabilir. Özel sektörde önemlidir ama devlet için bile geçerli olabilir. **Moody's, Standard and Poor's, Fitch** gibi kuruluşlar ülkeleri ve borçluları derecelendirir; en güvenilir borçlu en düşük faizle borçlanır, risk arttıkça faiz artar.
- **Faiz oranı riski:** asıl olarak **çıkarılmış** tahvilleri etkiler. Pazar faizi **artarsa** eski düşük kuponlu tahvilin değeri, yeni tahvillerle rekabet edebilmek için **düşer**; faiz **düşerse** tahvil **prim yapar**. (Ödenmeme riski ise daha çok ihraç öncesi karar aşamasında dikkate alınır.)
- **Enflasyon riski:** tahmin edilen ve edilmeyen olarak ikiye ayrılır. Enflasyon **tam tahmin edilirse** faiz satın alma gücü kaybını içerir ve teorik olarak risk **oluşmaz**. Gerçekte tam tahmin edilemez; enflasyonun artması tahvil verimini olumsuz etkiler.
- **Vade riski:** vade uzadıkça belirsizlik artar; yatırımcı **likiditeden vazgeçme bedeli** olarak uzun vadede daha yüksek faiz ister.
- **Likidite riski:** tahvilin kolayca nakde çevrilebilmesiyle ilgilidir; pazarın **büyüklüğüne ve derinliğine** bağlıdır ve **alış-satış fiyatı farkıyla** ölçülür (düşük fark = düşük risk). Tahvili vadeden önce nakde çevirmesi gerekebilecek yatırımcı için önemlidir; bu yüzden birçok kurumsal yatırımcı **büyük boyutlu** ihraçları tercih eder.

## 3. Tahvil değeri
> [!ezber] **Tahvil değeri = gelecekteki nakit akışlarının bugünkü değeri**
> TD = Σₜ₌₁ⁿ A / (1 + i)ᵗ + I / (1 + i)ⁿ
> A: dönemsel faiz, I: anapara, i: iskonto oranı, n: vade.
> İskonto oranı **piyasa faizi** ya da yatırımcının bu tahvilden **istediği verim**dir.

## 4. Verim kavramları ve karar tablosu
> [!ezber] **Üç verim**
> - **Nominal verim** = kupon faiz oranı (%10 kuponlu tahvilde %10).
> - **Cari verim** = c / TD (yıllık kupon tutarı ÷ tahvil değeri); hisse senedindeki **kâr payı verimine** benzer.
> - **Vadeye kadar verim (r, YTM):** piyasa değeri bilinen tahvilin **iç verim oranı**; TD formülünde i yerine r'yi bulursunuz.

- Vadeye kadar verimin **iki varsayımı** vardır: yatırımcı tahvili **vade sonuna kadar elde tutar** ve her yıl aldığı nakit akışını vade sonuna kadar **aynı oranla yeniden yatırır**.
- Örnek: %11 kuponlu, 7 yıllık tahvil pazar faizi %10 iken 1.048,68 TL ederse cari verim 110 / 1.048,68 ≈ **%10,49** olur.

> [!ezber] **Tahvil alım-satım kararı (Tablo 8.1)**
> r: vadeye kadar verim, i: pazar faizi ya da istenen verim.
> | Durum | Karar | Gerekçe |
> |---|---|---|
> | r = i | Kayıtsız kal | Tahvil gerçek değerinde |
> | r > i | **Satın al** | Tahvil **düşük** değerlenmiş |
> | r < i | Satın alma | Tahvil **yüksek** değerlenmiş |

- Karar için bir başka önemli nokta, yıllık **kupon faizinin (c) pazar faizinden (i) yüksek** olmasıdır.

## 5. Örnekler
**Yıllık kupon (Örnek 8.1, s. 163).** 7 yıl, 1.000 TL nominal, %11 kupon, pazar faizi %10:
- Kuponların bugünkü değeri: 110 × 4,8684 (7 yıllık anüite faktörü) = **535,52**
- Anaparanın bugünkü değeri: 1.000 × 0,51316 = **513,16**
- TD = **1.048,68 TL**. Kupon (%11) pazar faizinden (%10) yüksek olduğu için değer **nominalin üzerinde**.

**Altı aylık kupon (Örnek 8.2, s. 163-164).** 5 yıl, %11 kupon, yıllık bileşik pazar faizi %10:
- Dönem faizi %10'un yarısı değil, **eşdeğer** 6 aylık faizdir: (1,10)^0,5 − 1 = **0,04881**.
- Kupon 110 / 2 = **55 TL**, dönem sayısı 5 × 2 = **10** → TD = **1.048,07 TL**.

**Kupon tarihleri arasında değerleme (Örnek 8.3, s. 164).** 15 Haziran 2010'da çıkmış, 7 yıllık, %10 kuponlu tahvil; 5 Ekim 2014'te %9 ile değerleniyor:
- 2014 kuponu tahsil edilmiş; geriye 2015, 2016, 2017 kuponları ve 2017'de anapara kalır.
- İlk kupona **253 gün** var; bu yüzden üsler **253/365**, **1 + 253/365** ve **2 + 253/365** olur.
- TD = 100/1,09^(253/365) + 100/1,09^(1+253/365) + 1.100/1,09^(2+253/365) ≈ **1.052,78 TL**. Değerin içinde son kupondan bu yana **birikmiş faiz** de vardır.

**Altı aylık + araya düşen tarih (Örnek 8.4, s. 164).** Aynı mantık: 4 kupon (50 TL) kalmış, ilk kupona 71 gün var, 6 aylık eşdeğer faiz √1,09 − 1 = **%4,403** → TD ≈ **1.048,7 TL**.

> [!dikkat] Örneklerdeki küçük yazım hataları
> - Örnek 8.1'in açıklamasında anaparanın "**10'ncu yıldaki**" değeri yazıyor; tahvil 7 yıllık, doğrusu **7'nci yıl** (0,51316 = 1/1,10⁷).
> - Örnek 8.2'de iskonto oranı metinde "%4,8881" diye yazılmış; hesapta kullanılan **0,04881**, yani **%4,881**'dir.
> - Örnek 8.4'te ilk kupon tarihi bir yerde "15 Aralık 2015" yazıyor; doğrusu **15 Aralık 2014** (71 gün buna göre).
`,
  sorular: [
    {
      s: "Tahvil yatırımında **likidite riski** nasıl ölçülür?",
      c: ["Tahvilin alış ve satış fiyatı arasındaki farkla", "Tahvilin kupon faizi ile pazar faizi arasındaki farkla", "İhraççının kredi derecelendirme notuyla", "Tahvilin vadeye kalan gün sayısıyla", "Beklenen ve gerçekleşen enflasyon farkıyla"],
      d: 0,
      a: "Likidite riski tahvilin istenince kolayca nakde çevrilebilmesiyle ilgilidir ve **alış-satış fiyatı farkıyla** ölçülür: düşük fark düşük, yüksek fark yüksek risk. Bu risk pazarın büyüklüğüne ve derinliğine bağlıdır; bu yüzden birçok kurumsal yatırımcı büyük boyutlu ihraçları tercih eder.",
      k: "1009 resmi not s. 162"
    },
    {
      s: "Notlara göre gelecek dönemin enflasyon hızı **tam olarak tahmin edilebilseydi** tahvil yatırımında enflasyon riski ne olurdu?",
      c: ["Vade uzadıkça orantılı biçimde artardı", "Faiz oranı riskine dönüşür, aynı büyüklükte kalırdı", "Yalnızca özel sektör tahvillerinde ortaya çıkardı", "Likidite riskiyle birlikte ölçülmesi gerekirdi", "Teorik olarak ortaya çıkmazdı"],
      d: 4,
      a: "Enflasyon tam tahmin edilirse tahvil faizi satın alma gücündeki kaybı **içerir** ve teorik olarak enflasyon riski **oluşmaz**. Gerçek hayatta enflasyon tam tahmin edilemediği için beklenen verim gerçekleşenden farklı olur; enflasyonun artması tahvil verimini olumsuz etkiler.",
      k: "1009 resmi not s. 162"
    },
    {
      s: "%11 kupon faizli, 7 yıl vadeli, 1.000 TL nominal değerli tahvilin değeri pazar faizi %10 iken 1.048,68 TL'dir. Bu tahvilin **cari verimi** yaklaşık kaçtır?",
      c: ["%5,25", "%9,54", "%10,00", "%10,49", "%11,00"],
      d: 3,
      a: "Cari verim = yıllık kupon ÷ tahvil değeri = 110 / 1.048,68 ≈ **%10,49**. %11 nominal verimdir (kupon oranı), %10 pazar faizidir; %9,54 kupon yerine 100 TL kullanmaktan (100/1.048,68), %5,25 ise yıllık kupon yerine yarısını kullanmaktan (55/1.048,68) gelir.",
      k: "1009 resmi not s. 162-163"
    },
    {
      s: "Bir tahvilin **vadeye kadar verimi %12**, yatırımcının bu tahvilden istediği verim ise **%10**'dur. Tablo 8.1'e göre karar ve gerekçe hangisidir?",
      c: ["Satın alma; tahvil yüksek değerlenmiş", "Satın al; tahvil düşük değerlenmiş", "Kayıtsız kal; tahvil gerçek değerinde", "Satın al; tahvil yüksek değerlenmiş", "Satın alma; tahvil düşük değerlenmiş"],
      d: 1,
      a: "r > i olduğunda tahvil **düşük değerlenmiştir** ve karar **satın al**dır. r = i ise tahvil gerçek değerindedir (kayıtsız kal), r < i ise yüksek değerlenmiştir (satın alma).",
      k: "1009 resmi not s. 163"
    },
    {
      s: "5 yıl vadeli, 1.000 TL nominal değerli, yıllık **%8** kupon ödeyen bir tahvilin pazar faizi **%10** iken değeri yaklaşık kaç TL'dir?",
      c: ["303,26", "924,18", "1.000,00", "1.020,92", "1.079,85"],
      d: 1,
      a: "TD = 80 × [1 − 1,10⁻⁵] / 0,10 + 1.000 / 1,10⁵ = 80 × 3,7908 + 620,92 = 303,26 + 620,92 ≈ **924,18 TL**. Kupon pazar faizinden düşük olduğu için değer nominalin **altındadır**. 303,26 yalnızca kuponların değeri; 1.020,92 kuponları iskontosuz toplamaktan (400 + 620,92); 1.079,85 ise kupon ve pazar faizini yer değiştirmekten gelir.",
      k: "1009 resmi not s. 162-163"
    },
    {
      s: "Yıllık %11 kuponlu, 5 yıl vadeli, **yılda iki kez** faiz ödeyen bir tahvil, **yıllık bileşik %10** pazar faiziyle değerleniyor. Hesapta kullanılacak dönem iskonto oranı, kupon tutarı ve dönem sayısı hangisidir?",
      c: ["%5, 55 TL, 10 dönem", "%5, 110 TL, 5 dönem", "%4,881, 110 TL, 5 dönem", "%4,881, 55 TL, 5 dönem", "%4,881, 55 TL, 10 dönem"],
      d: 4,
      a: "Yıllık bileşik %10'un 6 aylık **eşdeğeri** yarısı değil, (1,10)^0,5 − 1 = **0,04881**'dir. Kupon 110 / 2 = **55 TL**, dönem sayısı 5 × 2 = **10**'dur; tahvilin değeri 1.048,07 TL çıkar. %5 kullanmak yıllık bileşik faizi basitçe ikiye bölme hatasıdır.",
      k: "1009 resmi not s. 163-164"
    },
    {
      s: "Yıllık kupon ödeyen bir tahvil iki kupon tarihi arasında değerleniyor ve bir sonraki kupona **253 gün** var. **İkinci** kalan kuponun iskontolanmasında kullanılan üs hangisidir?",
      c: ["1 + 253/365", "2", "253/365", "2 + 253/365", "1 − 253/365"],
      d: 0,
      a: "İlk kupon 253/365 yıl sonra, sonrakiler birer yıl arayla gelir: üsler **253/365**, **1 + 253/365**, 2 + 253/365 … olur. Örnek 8.3'te bu yolla %10 kuponlu tahvilin %9 ile değeri ≈ 1.052,78 TL bulunur; değere son kupondan bu yana **birikmiş faiz** de dahildir.",
      k: "1009 resmi not s. 164"
    },
    {
      s: "**Vadeye kadar verim** hesabının dayandığı varsayımlar hangileridir?\n\nI. Yatırımcı tahvili vade sonuna kadar elinde tutar.\nII. Yatırımcı ara nakit akışlarını vade sonuna kadar aynı oranla yeniden yatırır.\nIII. Pazar faizi vade boyunca kupon faizine eşit kalır.",
      c: ["Yalnız I", "Yalnız II", "I ve III", "I ve II", "I, II ve III"],
      d: 3,
      a: "Vadeye kadar verim tahvilin **iç verim oranıdır** ve iki varsayıma dayanır: tahvil **vade sonuna kadar elde tutulur** (I) ve her yıl elde edilen nakit akışı vade sonuna kadar **bu oranla yeniden yatırılır** (II). Pazar faizinin kupona eşit kalması gibi bir varsayım yoktur; zaten r ile i'nin farkı alım-satım kararının konusudur.",
      k: "1009 resmi not s. 163"
    }
  ]
});
