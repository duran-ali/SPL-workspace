SPL.gun("1009", 32, {
  okuma: `
## Bugünün haritası
Tahvil piyasasının pratik yüzü: tahvil **hangi fiyattan kote edilir** (temiz/kirli fiyat, birikmiş faiz, gün sayımı), **işlem görmeyen** bir tahvil nasıl fiyatlanır (**matrix**), ve bir tahvilin referansa göre **ne kadar fazla verim** sunduğu nasıl ölçülür (**getiri makası, G-spread, Z-spread**).

1. Temiz fiyat, kirli fiyat ve birikmiş faiz
2. Gün sayımı kuralları
3. Matrix fiyatlaması
4. Getiri makası ve bileşenleri
5. G-spread
6. Z-spread
7. Makasın dinamiği

---

## 1. Temiz fiyat, kirli fiyat ve birikmiş faiz
- **Fiyat kotasyonu:** uzlaşma tarihinde (settlement date) alıcının satıcıya ödeyeceği fiyatın temeli.

> [!ezber] **Kirli fiyat = Temiz fiyat + Birikmiş (tahakkuk etmiş) faiz**
> D_p = C_p + AI
> - **Temiz fiyat (clean price):** birikmiş kupon faizinden arındırılmış fiyat. Tahviller **temiz fiyatla kote edilir**, çünkü temiz fiyatın oynaklığı kirli fiyattan **daha azdır**.
> - **Kirli fiyat (dirty price):** uzlaşma tarihinde alıcının **fiilen ödediği** fiyat.
> - **AI = (t / T) × C**; t: son kupon tarihinden uzlaşma tarihine kadar gün, T: kupon dönemi (referans dönem), C: dönemsel kupon tutarı.

- Örnek (s. 188): %10 kuponlu (6 ayda bir), kuponları 15 Nisan-15 Ekim'de ödenen devlet tahvili 1 Haziran'da **82,5 TL**'den kote ediliyor. Referans dönem 183 gün, geçen gün 47 → AI = 47/183 × 5 ≈ **1,28** → kirli fiyat ≈ **83,78 TL**. Kurumsal tahvil (30/360) olsaydı: 45/180 × 5 = 1,25 → **83,75 TL**.
- **Örnek 8.16 (s. 189):** %15 kuponlu (6 ayda 7,5) devlet tahvili, sonraki kupona 147 gün, referans dönem 184 gün → geçen gün 184 − 147 = 37; AI = 37/184 × 7,5 ≈ 1,51; kirli fiyat 92,25 ise temiz (kotasyon) fiyat ≈ **90,74 TL**.

## 2. Gün sayımı kuralları
> [!ezber] **Üç kural ve nerede kullanıldıkları**
> | Kural | Esas | Genellikle |
> |---|---|---|
> | Gerçek/Gerçek (Actual/Actual) | yıl 365 gün, ayın gerçek gün sayısı | **devlet tahvilleri** |
> | 30/360 | yıl 360 gün, her ay 30 gün | **kurumsal tahviller** |
> | Gerçek/360 (Actual/360) | yıl 360 gün, ayın gerçek gün sayısı | **hazine bonoları** |

- Bağlayıcı tek bir merkezi otorite yoktur; **ISDA ve ICMA**'nın önerdiği uygulamalar uluslararası piyasalarda fiilî standart hâline gelmiştir.
- Türkiye'de **DİBS** fiyatlaması **temiz fiyat** esasına dayanır; faiz hesabında **Gerçek/Gerçek (Actual/Actual – ISMA)** kullanılır.

## 3. Matrix fiyatlaması
- **Aktif piyasası olmayan** ya da **yeni ihraç edilecek** kurumsal tahvilin değerini bulmak için kullanılan **dolaylı** yöntem.
- Adımlar: benzer ve aktif işlem gören **referans tahvillerin** fiyatlarından **vadeye kadar verimleri** hesaplanır → değerlenecek tahvilin vadesine karşılık gelen verim **doğrusal enterpolasyonla** bulunur → tahvilin nakit akışları bu verimle iskonto edilir.
- Sağlıklı sonuç için referans tahvillerin **kredi kalitesi**, değerlenen tahvilinkine **benzemelidir**. Referans tahvil sayısı arttıkça fiyatlamanın doğruluğu ve güvenilirliği **artar**.

> [!bilgi] Notlardaki örnek (s. 189-190)
> 3 yıllık, %10 kuponlu (6 ayda bir) A tahvili; referanslar B (2 yıl, verim ≈ %9,1) ve C (5 yıl, verim ≈ %11,7).
> YTM_A = 9,1 × (5 − 3)/(5 − 2) + 11,7 × (3 − 2)/(5 − 2) ≈ **%9,9** → 6 aylık %4,95 ile P_A ≈ **100,25 TL**.

> [!dikkat] Dört referans tahvilli X örneği
> s. 190'daki tabloda Y, Z, T ve W tahvillerinin verimleri (%8,25 / %5,77 / %6,28 / %4,82) verilen fiyat ve kuponlarla tutmuyor. Örneğin Z (%7 kupon, 99 TL) nominalin **altında** işlem gördüğü için verimi kuponundan **yüksek** olmalı, tabloda ise %5,77. Fiyatlardan hesaplanan verimler yaklaşık %10,3 / %8,1 / %8,2 / %8,1'dir. Bu örneğin sayıları sorulmadı; yöntemi (aynı vadelerin ortalaması, sonra enterpolasyon) bilin.

## 4. Getiri makası ve bileşenleri
- **Getiri makası (yield spread):** diğer özellikleri aynı iki tahvilin **vadeye kadar verimleri arasındaki fark**. Önce bir **referans tahvil (benchmark)** seçilir; risk primi düşük olduğu için genellikle **devlet tahvilleri**, onların da en aktif ve hacmi en yüksek olanları (**on the run**).

> [!ezber] **Verimin bileşenleri**
> - Devlet tahvili: YTM = nominal risksiz faiz + **vade primi**
> - Kurumsal tahvil: YTM = nominal risksiz faiz + vade primi + **likidite primi** + **kredi primi**
> - **Kurumsal tahvilin getiri makası = likidite primi + kredi primi**

- Hazine bonosu yalnızca nominal risksiz faizi, devlet tahvili buna ek olarak vade primini, kurumsal tahvil ise ayrıca likidite ve kredi primini taşır.
- Referans tahvillerde vade uzadıkça daha fazla risk primi istendiği için verim artar; vade yapısı **pozitif eğimli** olur.
- Kurumsal tahvillerde işlem hacmi görece **düşük** ve **temerrüt** olasılığı bulunduğu için likidite ve kredi primi istenir.

## 5. G-spread
- **G-spread (government spread):** aynı vadeli **referans devlet tahvili** ile kurumsal tahvilin vadeye kadar verimleri arasındaki fark. Örnek: 5 yıllık devlet %4,5, aynı vadeli kurumsal %5 → G = **%0,5**.
- Vadeler uyuşmuyorsa iki referans tahvil arasında **doğrusal enterpolasyon** yapılır. Örnek: A (referans, 4 yıl, %9), C (referans, 8 yıl, %10,5), B (kurumsal, 5 yıl, %12): g = (8 − 5)/(8 − 4) × 9 + (5 − 4)/(8 − 4) × 10,5 = **%9,375** → G = 12 − 9,375 = **%2,625**.
- **Örnek 8.17 (s. 194):** aynı vadeli referans ve kurumsal tahvilin verimleri fiyatlarından bulunur (yaklaşık %8,72 ve %13,5) ve farkları G-spread'dir (notlarda %4,8).

## 6. Z-spread
> [!ezber] **Z-spread (zero volatility spread)**
> Her nakit akışı **kendi vadesinin spot faizine sabit bir Z makası eklenerek** iskonto edilir:
> P = C/(1 + z₁ + Z) + C/(1 + z₂ + Z)² + … + (100 + C)/(1 + zₙ + Z)ⁿ
> Z, bu eşitliği piyasa fiyatına eşitleyen makastır.

- Notlardaki örnek: spot faizler %10 / %12 / %14, 3 yıllık %10 kuponlu tahvil, Z = 150 baz puan → fiyat ≈ 88,2 TL.
- **Örnek 8.18 (s. 195):** yatay %10 spot eğrisi, 1 yıllık %7 kuponlu (6 ayda 3,5) tahvil 94,75 TL → 94,75 = 3,5/(1 + 0,05 + Z/2) + 103,5/(1 + 0,05 + Z/2)² → Z ≈ **%2,75**.

> [!dikkat] s. 192'deki Z-spread örneği
> Formülün ilk teriminde 150 baz puan yerine **0,0105** yazılmış; diğer iki terimde 0,015 kullanılmış. Hesaplanan fiyat (88,19) bu yüzden küçük bir sapma taşıyor (tutarlı hesapla ≈ 88,12). Sorularda bu örneğin fiyatı kullanılmadı.

## 7. Makasın dinamiği
- Belirsizlik ve risk **arttığında** risk iştahı azalır, getiri makası **genişler**; koşullar iyileşince risk iştahı artar, makas **daralır**. Bunun nedeni istenen risk priminin konjonktürle değişmesidir.
- **Düşük kredi kaliteli** tahvillerde (**high yield**) makas oynaklığı **daha yüksek**, **yüksek kredi kaliteli** tahvillerde (**investment grade**) daha düşüktür. Notlardaki grafikte iki grup arasındaki fark 2020 başında **Covid-19** ile açılmıştır.
`,
  sorular: [
    {
      s: "Tahvil kotasyonunda **temiz fiyat** ile **kirli fiyat** için hangisi doğrudur?",
      c: ["Tahviller temiz fiyatla kote edilir; alıcı uzlaşmada kirli fiyatı öder", "Tahviller kirli fiyatla kote edilir; alıcı uzlaşmada temiz fiyatı öder", "Kirli fiyat, temiz fiyattan birikmiş faiz çıkarılarak bulunur", "Temiz fiyatın oynaklığı kirli fiyattan fazla olduğu için tercih edilir", "Birikmiş faiz yalnızca kurumsal tahvillerde hesaplanır"],
      d: 0,
      a: "Tahviller **temiz fiyatla** (birikmiş faizden arındırılmış) kote edilir, çünkü temiz fiyatın oynaklığı **daha azdır**. Uzlaşma tarihinde alıcının fiilen ödediği fiyat **kirli fiyattır**: kirli fiyat = temiz fiyat + birikmiş faiz.",
      k: "1009 resmi not s. 187-188"
    },
    {
      s: "Yıllık %12 kuponlu (6 ayda bir ödemeli) bir **devlet tahvili** 95 TL'den kote ediliyor. Son kupondan bu yana **60 gün** geçmiş, referans dönem **182 gün**dür. Alıcının ödeyeceği **kirli fiyat** yaklaşık kaç TL'dir?",
      c: ["93,02", "95,00", "96,98", "97,00", "98,96"],
      d: 2,
      a: "Devlet tahvilinde Gerçek/Gerçek kuralı: AI = 60/182 × 6 ≈ 1,98 → kirli fiyat = 95 + 1,98 ≈ **96,98 TL**. 97,00 kurumsal tahvillerdeki 30/360 kuralından (60/180 × 6 = 2), 98,96 yıllık kuponun tamamını kullanmaktan, 93,02 birikmiş faizi çıkarmaktan gelir.",
      k: "1009 resmi not s. 188"
    },
    {
      s: "Notlara göre **hazine bonolarında** birikmiş faiz hesabında genellikle hangi gün sayımı kuralı uygulanır?",
      c: ["Gerçek/Gerçek (Actual/Actual)", "30/360", "Gerçek/365 (Actual/365) sabit", "30/365", "Gerçek/360 (Actual/360)"],
      d: 4,
      a: "Genel olarak **devlet tahvillerinde Gerçek/Gerçek**, **kurumsal tahvillerde 30/360**, **hazine bonolarında Gerçek/360** uygulanır. Gerçek/360 yılı 360 gün sayar ama ayın gerçek gün sayısını kullanır. Türkiye'de DİBS'lerde Gerçek/Gerçek (ISMA) kullanılır.",
      k: "1009 resmi not s. 188-189"
    },
    {
      s: "Matrix fiyatlamasında, kredi kalitesi benzer iki referans tahvilin vadeye kadar verimleri **2 yıl için %8**, **6 yıl için %12**'dir. Değerlenecek **5 yıllık** tahvil için doğrusal enterpolasyonla bulunan verim kaçtır?",
      c: ["%8,00", "%9,00", "%10,00", "%11,00", "%12,00"],
      d: 3,
      a: "YTM = 8 × (6 − 5)/(6 − 2) + 12 × (5 − 2)/(6 − 2) = 2 + 9 = **%11**. 5 yıl, 6 yıla daha yakın olduğu için %12'ye daha çok ağırlık verilir. Ağırlıkları ters çevirmek %9'u, basit ortalama %10'u verir. Bulunan verimle tahvilin nakit akışları iskonto edilerek fiyat bulunur.",
      k: "1009 resmi not s. 189-190"
    },
    {
      s: "Notlara göre bir **kurumsal tahvilin getiri makası** hangi bileşenlerden oluşur?",
      c: ["Nominal risksiz faiz ve vade primi", "Vade primi ve kredi primi", "Nominal risksiz faiz ve likidite primi", "Yalnızca kredi primi", "Likidite primi ve kredi primi"],
      d: 4,
      a: "Devlet tahvilinin verimi = nominal risksiz faiz + vade primi; kurumsal tahvilin verimi bunlara ek olarak **likidite primi + kredi primi** içerir. Kurumsal tahvilin işlem hacmi görece düşük ve temerrüt olasılığı olduğu için bu iki prim istenir; getiri makası da bu ikisinin toplamıdır.",
      k: "1009 resmi not s. 191"
    },
    {
      s: "Referans devlet tahvillerinin verimleri **3 yıl için %10**, **7 yıl için %14**'tür. **4 yıllık** bir kurumsal tahvilin vadeye kadar verimi **%14,5** ise enterpolasyonlu **G-spread** kaçtır?",
      c: ["%0,50", "%1,50", "%2,50", "%3,50", "%4,50"],
      d: 3,
      a: "g = 10 × (7 − 4)/(7 − 3) + 14 × (4 − 3)/(7 − 3) = 7,5 + 3,5 = %11 → G = 14,5 − 11 = **%3,50**. Ağırlıkları ters çevirmek (%13) %1,50'yi, basit ortalama (%12) %2,50'yi, yalnızca 3 yıllık referansı kullanmak %4,50'yi, yalnızca 7 yıllığı kullanmak %0,50'yi verir.",
      k: "1009 resmi not s. 192"
    },
    {
      s: "Spot eğrisi tüm vadelerde **%8** (yatay) iken 1 yıl vadeli, yıllık %6 kuponlu (6 ayda bir 3 TL) tahvil **97 TL**'den işlem görüyor. Bu tahvilin **Z-spread**'i yaklaşık kaçtır?",
      c: ["%0,60", "%1,21", "%4,60", "%6,00", "%9,21"],
      d: 1,
      a: "97 = 3/(1 + 0,04 + Z/2) + 103/(1 + 0,04 + Z/2)² → dönem oranı ≈ %4,60 → 0,04 + Z/2 = 0,0460 → Z ≈ **%1,21**. %9,21 tahvilin yıllık vadeye kadar verimidir (makas değil), %4,60 altı aylık oran, %0,60 ise Z/2'yi Z sanmaktan gelir.",
      k: "1009 resmi not s. 192, 195"
    },
    {
      s: "Getiri makasının piyasa koşullarına göre değişimi için hangisi doğrudur?",
      c: ["Belirsizlik artınca makas genişler; high yield tahvillerde makas oynaklığı daha yüksektir", "Belirsizlik artınca makas daralır; investment grade tahvillerde makas oynaklığı daha yüksektir", "Risk iştahı artınca makas genişler; iki kredi grubunun oynaklığı aynıdır", "Makas yalnızca vade primine bağlıdır, konjonktürle değişmez", "Belirsizlik artınca makas genişler; investment grade tahvillerde makas oynaklığı daha yüksektir"],
      d: 0,
      a: "Belirsizlik ve risk arttığında risk iştahı azalır, makas **genişler**; koşullar iyileşince **daralır**. **Düşük kredi kaliteli (high yield)** tahvillerde makas oynaklığı **daha yüksek**, **investment grade** tahvillerde daha düşüktür; fark 2020 başında Covid-19 ile açılmıştır.",
      k: "1009 resmi not s. 193-194"
    }
  ]
});
