SPL.gun("1009", 3, {
  okuma: `
## Bugünün haritası
Anüite konusunu tamamlıyoruz: ödemeler **dönem başında** yapılırsa formül nasıl değişir, bir kredinin **taksiti**, ilk taksitteki **faiz ve anapara** payı ve belli bir süre sonra **kalan borç** nasıl bulunur? Ardından sonsuza kadar süren ödemeleri, yani **perpetüiteyi** ve **büyüyen perpetüiteyi** öğreniyoruz.

1. Dönem başı ödemeli anüite
2. Kredi taksiti ve toplam faiz
3. Kalan borç (bakiye) hesabı
4. Perpetüite
5. Büyüyen perpetüite ve Gordon modeli

---

## 1. Dönem başı ödemeli anüite
Dünkü formüller ödemelerin **dönem sonunda** yapıldığını varsayar. Nakit akışları her dönemin **başında** başlarsa her ödeme bir dönem **daha erken** gelir; bugünkü değer **(1 + r)** ile çarpılır.

> [!ezber] **Dönem başı ödemeli anüitenin bugünkü değeri:**
> **ABD = A × {[1 − 1/(1 + r)ⁿ] / r} × (1 + r)**

## 2. Kredi taksiti ve toplam faiz
Kredinin tutarı, taksitlerin bugünkü değerine eşittir. Formülde ABD yerine kredi tutarı konup **A (taksit)** çekilir.

> [!bilgi] **Örnek 1.9:** 1.000.000 TL borç, 12 eşit taksit, **dönem başı** ödeme, yıllık %24 → aylık r = %24 / 12 = **%2**.
> 1.000.000 = A × [(1 − 1/1,02¹²) / 0,02] × 1,02 → **A ≈ 92.705,49 TL**
> Toplam ödeme = 12 × 92.705,49 = **1.112.465,88 TL**; toplam faiz = 1.112.465,88 − 1.000.000 = **112.465,88 TL**.

## 3. Kalan borç (bakiye)
Eşit taksitli bir kredide **her taksit faiz + anapara** içerir. İlk taksitteki faiz, **borcun tamamı × dönemsel faiz oranıdır**; taksitin geri kalanı anaparayı azaltır.

> [!ezber] **Belirli bir süre sonra kalan borç:** kalan taksitlerin bugünkü değeridir.
> **Bakiye = A × [1 − (1 + r)^(N − n)] / r**
> n: toplam taksit sayısı, N: ödenmiş taksit sayısı (n − N kalan taksit).

> [!bilgi] **Örnek 1.10:** 5 yıl vadeli 5.000.000 TL kredi, **ay sonu** eşit taksit, yıllık %30 → aylık r = **%2,5**, n = 60.
> - Taksit: 5.000.000 = A × (1 − 1/1,025⁶⁰) / 0,025 → **A ≈ 161.767 TL**
> - İlk taksitteki **faiz** = 5.000.000 × 0,025 = **125.000 TL**; **anapara** = 161.767 − 125.000 = **36.767 TL**
> - 18 ay sonra 42 taksit kalır: B = 161.767 × [1 − 1,025^(18 − 60)] / 0,025 ≈ **4.176.922 TL**

## 4. Perpetüite (sürekli ödemeler)
**Perpetüite:** teorik olarak **sonsuz süre** devam eden ve her dönem sonunda **sabit tutarlı** nakit akışı sağlayan seri. Toplam dönem sayısı sonsuz kabul edilir.

| | Anüite | Perpetüite |
|---|---|---|
| Dönem sayısı | **Sınırlı** (n) | Teorik olarak **sonsuz** (n → ∞) |

Perpetüiteye yakın örnekler: süresiz temettü ödeyeceği düşünülen bir hisse, el değiştirmesi planlanmayan ve kirası uzun süre değişmeyecek bir işyeri, devletin süresiz kupon ödeme taahhüdü içeren teorik sürekli tahvil (**consol bond**).

> [!ezber] **Perpetüitenin bugünkü değeri: BD₀ = A / r**
> A: her dönem sonu elde edilen sabit nakit akışı, r: dönemsel iskonto oranı (gerekli getiri).

> [!bilgi] **Örnek 1.11:** Yıllık net kira 80.000 TL, yatırımcının talep ettiği getiri %40 → BD₀ = 80.000 / 0,40 = **200.000 TL** (ödenebilecek en yüksek fiyat).

## 5. Büyüyen perpetüite
Kira ve temettü gibi akışlar çoğu zaman her yıl belli oranda **artar**; sabit perpetüite varsayımı bu durumda gerçekçi değildir ve yanıltıcı sonuç verir. **Büyüyen perpetüitede** ödemeler A, A(1 + g), A(1 + g)², … şeklindedir.

> [!ezber] **Büyüyen perpetüite: BD₀ = A₁ / (r − g)**
> A₁: **1. yıl sonundaki** ödeme, g: sabit büyüme oranı. Formül ancak **r > g** ise kullanılabilir; aksi hâlde bugünkü değer sonsuza gider.

> [!bilgi] **Örnek 1.12:** Gelecek yılın kirası 200.000 TL, kira her yıl ≈ %8 artıyor, iskonto oranı %18: BD = 200.000 / (0,18 − 0,08) = **2.000.000 TL**.

Temettüler sabit oranda büyüyen perpetüite gibi ele alınınca **Gordon modeli** elde edilir: **P₀ = D₁ / (r − g)**, **D₁ = D₀ × (1 + g)**.

> [!bilgi] **Örnek 1.13:** Geçen yıl ödenen temettü D₀ = 5 TL, g = %9, r = %18.
> - D₁ = 5 × 1,09 = **5,45 TL**; P₀ = 5,45 / (0,18 − 0,09) ≈ **60,56 TL**
> - Borsa fiyatı 110 TL > 60,56 TL → hisse **aşırı değerlenmiş (overpriced)** görünür.
> - g %6'ya düşerse: D₁ = 5,30 TL; P₀ = 5,30 / 0,12 ≈ **44,17 TL**. Büyüme oranındaki 3 puanlık düşüş değeri ciddi ölçüde azaltır.

> [!dikkat] Gordon modelinde payda **D₀ değil D₁** kullanılır. Soruda "geçen yıl ödenen" temettü verildiyse önce (1 + g) ile büyütün.
`,
  sorular: [
    {
      s: "Anüite ödemeleri dönem sonu yerine **dönem başında** yapılırsa, dönem sonu formülüyle bulunan bugünkü değer nasıl düzeltilir?",
      c: ["(1 + r) ile bölünür", "(1 + r) ile çarpılır", "Dönem sayısı bir artırılır", "r yerine r/2 kullanılır", "Değişmez, aynı formül kullanılır"],
      d: 1,
      a: "Ödemeler dönem başında başlarsa her ödeme bir dönem erken gelir; bu yüzden formül (1.5) ile bulunan bugünkü değer **(1 + r) ile çarpılır**: ABD = A × {[1 − 1/(1 + r)ⁿ] / r} × (1 + r).",
      k: "1009 resmi not s. 12"
    },
    {
      s: "100.000 TL'lik bir borç 12 ay boyunca **her ayın başında** eşit taksitle ödenecektir. Aylık faiz %1 ise aylık taksit yaklaşık kaç TL olur?",
      c: ["8.333,33 TL", "8.884,88 TL", "8.796,91 TL", "9.000,00 TL", "8.465,12 TL"],
      d: 2,
      a: "100.000 = A × [(1 − 1/1,01¹²) / 0,01] × 1,01 = A × 11,2551 × 1,01 = A × 11,3676 → **A ≈ 8.796,91 TL**. 8.884,88 TL ödemeler ay sonunda yapılsaydı bulunurdu; dönem başı ödemede taksit daha düşüktür.",
      k: "1009 resmi not s. 12"
    },
    {
      s: "Notlardaki örnekte 1.000.000 TL borç, dönem başı ödemeli **92.705,49 TL**'lik 12 taksitle kapatılmaktadır. Bu kredide ödenen **toplam faiz** yaklaşık kaç TL'dir?",
      c: ["92.705,49 TL", "240.000,00 TL", "1.112.465,88 TL", "112.465,88 TL", "20.000,00 TL"],
      d: 3,
      a: "Toplam ödeme = 12 × 92.705,49 = 1.112.465,88 TL. Toplam faiz = 1.112.465,88 − 1.000.000 = **112.465,88 TL**.",
      k: "1009 resmi not s. 12"
    },
    {
      s: "200.000 TL'lik bir kredi aylık %2 faizle **24 ay sonu taksitle** geri ödenecektir; taksit yaklaşık 10.574 TL'dir. **İlk taksitteki anapara** payı yaklaşık kaç TL'dir?",
      c: ["4.000 TL", "8.333 TL", "10.574 TL", "6.574 TL", "2.115 TL"],
      d: 3,
      a: "İlk taksitteki faiz, borcun tamamı üzerinden hesaplanır: 200.000 × 0,02 = 4.000 TL. Anapara payı = taksit − faiz = 10.574 − 4.000 ≈ **6.574 TL**.",
      k: "1009 resmi not s. 13"
    },
    {
      s: "Eşit taksitli bir kredide belirli sayıda taksit ödendikten sonra **kalan borç** nasıl bulunur?",
      c: ["Ödenmiş taksitlerin gelecekteki değeriyle", "Kredi tutarından ödenmiş taksitlerin toplamı çıkarılarak", "Kalan taksit sayısı ile taksit tutarı çarpılarak", "Kredi tutarı kalan vadeyle orantılanarak", "Kalan taksitlerin bugünkü değeriyle"],
      d: 4,
      a: "Kalan borç, **kalan taksitlerin bugünkü değeridir**: B = A × [1 − (1 + r)^(N − n)] / r. Notlardaki örnekte 60 aylık kredide 18 ay sonra kalan 42 taksitin bugünkü değeri ≈ 4.176.922 TL'dir. Taksitlerin toplamını çıkarmak faiz payını yok saydığı için yanlıştır.",
      k: "1009 resmi not s. 12-13"
    },
    {
      s: "Yıllık net kira geliri **60.000 TL** olan ve kiranın sonsuza kadar sabit kalacağı varsayılan bir işyeri için yatırımcı **%15** getiri talep ediyor. Ödenebilecek en yüksek fiyat kaç TL'dir?",
      c: ["400.000 TL", "9.000 TL", "460.000 TL", "69.000 TL", "600.000 TL"],
      d: 0,
      a: "Sabit perpetüitenin bugünkü değeri BD₀ = A / r = 60.000 / 0,15 = **400.000 TL**.",
      k: "1009 resmi not s. 13-14"
    },
    {
      s: "**Büyüyen perpetüite** formülünün (BD₀ = A₁ / (r − g)) kullanılabilmesi için hangi koşul gerekir?",
      c: ["Büyüme oranının iskonto oranından büyük olması", "Büyüme oranının sıfır olması", "Gerekli getirinin büyüme oranını aşması", "Nakit akışlarının sınırlı sayıda olması", "Ödemelerin dönem başında yapılması"],
      d: 2,
      a: "Formülün kullanılabilmesi için **r > g** olmalıdır; aksi hâlde bugünkü değer sonsuza gider. Büyüme sıfırsa formül sabit perpetüiteye (A / r) dönüşür ama bu bir koşul değildir.",
      k: "1009 resmi not s. 14"
    },
    {
      s: "Bir şirket geçen yıl hisse başına **D₀ = 4 TL** temettü ödemiştir. Temettülerin her yıl **%5** büyümesi bekleniyor ve gerekli getiri **%15**'tir. Gordon modeline göre hissenin teorik değeri kaç TL'dir?",
      c: ["26,67 TL", "40,00 TL", "42,00 TL", "44,10 TL", "28,00 TL"],
      d: 2,
      a: "Önce gelecek yılın temettüsü bulunur: D₁ = D₀ × (1 + g) = 4 × 1,05 = 4,20 TL. P₀ = D₁ / (r − g) = 4,20 / (0,15 − 0,05) = **42 TL**. 40 TL, D₀'ı paya koyma hatasıyla bulunur.",
      k: "1009 resmi not s. 14-15"
    }
  ]
});
