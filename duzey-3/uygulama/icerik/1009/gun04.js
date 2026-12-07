SPL.gun("1009", 4, {
  okuma: `
## Bugünün haritası
Finansal varlıklar yalnız iki özelliğine göre değerlendirilir: **getiri** ve **risk**. Bugün getirinin nasıl ölçüldüğünü görüyoruz: tek dönemlik **elde tutma getirisi**, çok dönemli getiri, **aritmetik** ve **geometrik** ortalama getiri ve dönem içinde para eklenip çekildiğinde kullanılan **para ağırlıklı getiri (iç verim oranı)**.

1. Getiri ve risk: finansal varlıkların iki özelliği
2. Elde tutma getirisi
3. Çok dönemli getiri
4. Aritmetik ve geometrik ortalama getiri
5. Para ağırlıklı getiri (iç verim oranı)

---

## 1. Getiri ve risk
- Fiziksel bir varlık (kitaplık, araba) pek çok özelliğe bakılarak seçilir; **finansal varlıklar ise yalnız getiri ve risk** ile değerlendirilir. Bu, iki varlık türü arasındaki en önemli farklardan biridir.
- Ortalama ve varyansla değerlendirme yaparken **getirilerin normal dağıldığı** varsayılır; çünkü normal dağılım ortalaması ve varyansıyla tamamen tanımlanır.
- Finansal varlıklarda iki tür gelir vardır: (1) **dönemsel gelirler** (nakit temettü, faiz; her varlıkta olmayabilir) ve (2) **sermaye kazancı veya kaybı** (fiyattaki artış veya azalış).

## 2. Elde tutma getirisi
Tek bir dönem için hesaplanan getiri **elde tutma getirisidir** ve **tek bir hesaplama yolu** vardır. Çok dönemli getiri ise farklı yollarla hesaplanabilir. Elde tutma dönemi 1 gün, 1 hafta, 1 yıl ya da herhangi bir süre olabilir.

> [!ezber] **R = (Pₜ − Pₜ₋₁ + Dₜ) / Pₜ₋₁** = sermaye kazancı + kâr payı (faiz) verimi
> P: fiyat, D: dönemsel getiri (kâr payı veya faiz).

> [!bilgi] Hisse 100 TL'ye alınıp 110 TL olmuş ve 4 TL kâr payı ödenmişse kazanç 14 TL, **elde tutma getirisi %14**'tür: **%10 sermaye kazancı + %4 kâr payı verimi**.

- Formül kâr payının **t zamanında** ödendiğini varsayar. Kâr payı **daha önce** ödenirse yatırımcı onu t'ye kadar değerlendirebileceği için getirisi **daha yüksek** olur.

## 3. Çok dönemli getiri
Birden fazla dönemin getirisi **bileşik faiz mantığıyla** birleştirilir:

> [!ezber] **R = [(1 + R₁) × (1 + R₂) × … × (1 + Rₙ)] − 1**
> Örnek: %11, %8 ve −%2 → 1,11 × 1,08 × 0,98 − 1 = **%17,48** (üç yıllık getiri).

## 4. Aritmetik ve geometrik ortalama getiri
> [!ezber] **Aritmetik getiri:** getirilerin basit ortalaması: R̄ = (R₁ + R₂ + … + R_T) / T
> **Geometrik getiri:** R̄_G = [(1 + R₁) × (1 + R₂) × … × (1 + R_T)]^(1/T) − 1

- Aritmetik getiri, basit faizdeki gibi her dönem başında **yatırılan tutarın aynı** olduğunu varsayar. Geometrik getiride kazançlar yeniden yatırıldığı için yatırılan tutar her dönem değişir (**bileşik faiz mantığı**).

> [!bilgi] **Getiriler −%45, %32, %28:** aritmetik ortalama **%5**, geometrik ortalama ≈ **−%2,4**. 100 TL gerçekte 55 → 72,6 → **92,9 TL** olur; bu, geometrik getiriyle bulunan tutardır. %5 aritmetik getiri ise 115,8 TL gösterir ve gerçeği yansıtmaz.

| Hisse | 1. yıl | 2. yıl | 3. yıl | Aritmetik | Geometrik |
|---|---|---|---|---|---|
| X | −20 | −10 | 25 | −1,67 | −3,45 |
| Y | 10 | 5 | −2 | 4,33 | 4,25 |
| Z | 5 | 5 | 5 | 5,00 | 5,00 |

- Getiriler birbirine yakın ve **aynı işaretliyse** aritmetik getiri gerçeğe yakın sonuç verir; işaretler farklılaştıkça ve değerler birbirinden uzaklaştıkça fark büyür. **Gözlemler ne kadar dağınıksa fark o kadar büyüktür.**

> [!ezber] - **Tek bir dönemi tahmin ederken** (gelecek yılın beklenen getirisi) **aritmetik ortalama** daha uygundur.
> - **Çok dönemli performansı özetlerken**, özellikle getiriler bileşikleniyorsa, **geometrik ortalama** tercih edilir.
> - **Aritmetik ortalama ≥ geometrik ortalama**; eşitlik yalnız **tüm dönem getirileri aynıysa** (tablodaki Z) geçerlidir.

> [!bilgi] **Matematiksel ilişki:** r_g ≈ r_A − σ²/2 (veya r_g = ln(1 + r_A)). İki ortalama arasındaki farkı belirleyen **volatilitedir**: volatilite arttıkça fark büyür; özellikle olumsuz piyasa dönemlerinde belirginleşir, çünkü aritmetik getiri **uç değerlere daha duyarlıdır**. Kısa veri setlerinde aritmetik, **uzun dönemli veri setlerinde geometrik** ortalama daha anlamlıdır. Geometrik yaklaşım kazançların dönem sonunda otomatik olarak yeniden yatırıldığını varsayar.

## 5. Para ağırlıklı getiri (iç verim oranı)
Aritmetik ve geometrik getiri, paranın **bir kez dönemin başında** yatırıldığını varsayar. Yatırımcı dönemler arasında para ekleyip çekiyorsa gerçek getiri için **para ağırlıklı getiri** kullanılır.

> [!ezber] **Σ NAₜ / (1 + İVO)ᵗ = 0** (t = 0 … T). Yatırılan paralar **nakit çıkışı (−)**, çekilen paralar ve dönem sonu değer **nakit girişi (+)** olarak yazılır.

> [!bilgi] Aynı getirilerle (−%45, %32, %28) yatırımcı başta 20 TL, 2. yıl başında 80 TL yatırıp 2. yıl sonunda 30 TL çekerse dönem sonu bakiye 115,3 TL olur. −20, −80, +30, +115,3 akışlarının **İVO'su ≈ %20,6**'dır. Bu kadar yüksek çıkmasının nedeni, büyük kaybın yaşandığı ilk yıl yatırılan tutarın **düşük** olmasıdır.

> [!dikkat] Para ağırlıklı getirinin en önemli dezavantajı: her yatırımcı farklı zamanlarda farklı tutarlar yatırdığı için **yatırımlar ve yatırımcılar arasında karşılaştırma yapmaya imkân tanımaz**.
`,
  sorular: [
    {
      s: "Bir hisse 75 TL'ye alınmış, dönem sonunda fiyatı 80 TL olmuş ve dönem sonunda 3 TL kâr payı ödenmiştir. **Elde tutma getirisi** yaklaşık yüzde kaçtır?",
      c: ["%4,00", "%6,67", "%10,00", "%10,67", "%11,43"],
      d: 3,
      a: "R = (Pₜ − Pₜ₋₁ + Dₜ) / Pₜ₋₁ = (80 − 75 + 3) / 75 = 8 / 75 ≈ **%10,67**. Bunun %6,67'si sermaye kazancı, %4'ü kâr payı verimidir.",
      k: "1009 resmi not s. 16-17"
    },
    {
      s: "Elde tutma getirisi formülü kâr payının dönem sonunda ödendiğini varsayar. Kâr payı **dönem sonundan önce** ödenirse yatırımcının getirisi için ne söylenebilir?",
      c: ["Kâr payı getiriden çıkarılır", "Getiri değişmez", "Getiri daha yüksek olur", "Getiri daha düşük olur", "Getiri yalnızca sermaye kazancından oluşur"],
      d: 2,
      a: "Kâr payı t zamanından önce ödenirse yatırımcı bu tutarı t'ye kadar başka bir şekilde değerlendirebilir; bu yüzden getirisi **daha yüksek** olur.",
      k: "1009 resmi not s. 17"
    },
    {
      s: "Bir fonun üç yıllık getirileri sırasıyla **%10, %20 ve −%10**'dur. Üç yıllık toplam (bileşik) getiri yüzde kaçtır?",
      c: ["%20,0", "%18,8", "%6,7", "%21,0", "%5,9"],
      d: 1,
      a: "Çok dönemli getiri bileşik faiz mantığıyla bulunur: R = 1,10 × 1,20 × 0,90 − 1 = 1,188 − 1 = **%18,8**. Getirilerin toplamı (%20) bileşik etkiyi yok sayar.",
      k: "1009 resmi not s. 17"
    },
    {
      s: "Yıllık getirileri **%10, −%5 ve %20** olan bir hissenin **geometrik ortalama** getirisi yaklaşık yüzde kaçtır?",
      c: ["%7,84", "%8,33", "%8,00", "%25,40", "%6,67"],
      d: 0,
      a: "R̄_G = (1,10 × 0,95 × 1,20)^(1/3) − 1 = 1,254^(1/3) − 1 ≈ **%7,84**. Aritmetik ortalama %8,33'tür; geometrik ortalama her zaman aritmetik ortalamaya eşit ya da ondan küçüktür.",
      k: "1009 resmi not s. 18"
    },
    {
      s: "Aritmetik ve geometrik ortalama getiri için hangisi **yanlıştır**?",
      c: ["Gelecek yılın beklenen getirisini tahmin ederken aritmetik ortalama daha uygundur", "Çok dönemli performans özetlenirken geometrik ortalama tercih edilir", "Gözlemler dağıldıkça iki ortalama arasındaki fark büyür", "Geometrik ortalama genellikle aritmetik ortalamadan büyüktür", "İki ortalama yalnızca tüm dönem getirileri aynıysa eşittir"],
      d: 3,
      a: "**Aritmetik ortalama her zaman geometrik ortalamadan büyük veya ona eşittir**; eşitlik yalnız tüm dönem getirileri aynı olduğunda geçerlidir. Diğer ifadeler notlarla uyumludur.",
      k: "1009 resmi not s. 18-19"
    },
    {
      s: "Aritmetik ortalama getirisi **%10** ve getiri standart sapması **%20** olan bir varlığın geometrik getirisi, r_g ≈ r_A − σ²/2 yaklaşımıyla yaklaşık kaçtır?",
      c: ["%10", "%9", "%8", "%6", "%0"],
      d: 2,
      a: "r_g ≈ r_A − σ²/2 = 0,10 − (0,20²) / 2 = 0,10 − 0,02 = **%8**. Volatilite arttıkça aritmetik ve geometrik getiri arasındaki fark büyür.",
      k: "1009 resmi not s. 19"
    },
    {
      s: "Bir yatırımcı bugün 100 TL yatırıyor, 1 yıl sonra 100 TL daha ekliyor ve 2. yıl sonunda portföyün değeri **231 TL** oluyor. Yatırımcının **para ağırlıklı getirisi (İVO)** yüzde kaçtır?",
      c: ["%5,0", "%10,0", "%15,5", "%31,0", "%20,6"],
      d: 1,
      a: "Nakit akışları: −100, −100, +231. %10'da: −100 − 100/1,10 + 231/1,21 = −100 − 90,91 + 190,91 = 0. Bu nedenle **İVO = %10**. Kontrol: 100 × 1,21 + 100 × 1,10 = 231.",
      k: "1009 resmi not s. 19-20"
    },
    {
      s: "Notlara göre **para ağırlıklı getiri** yönteminin en önemli dezavantajı hangisidir?",
      c: ["Dönem içi para giriş ve çıkışlarını dikkate almaması", "Paranın dönem başında bir kez yatırıldığını varsayması", "Bileşik faiz mantığını hiçbir şekilde kullanmaması", "Yalnızca tek dönemlik getiriler için kullanılabilmesi", "Yatırımcılar arasında karşılaştırmaya imkân vermemesi"],
      d: 4,
      a: "Her yatırımcı farklı dönemlerde farklı tutarlarda yatırım yaptığı için para ağırlıklı getiri **yatırımlar ve yatırımcılar arasında karşılaştırma yapmaya imkân tanımaz**. Para giriş-çıkışlarını dikkate almak ise bu yöntemin amacıdır.",
      k: "1009 resmi not s. 20"
    }
  ]
});
