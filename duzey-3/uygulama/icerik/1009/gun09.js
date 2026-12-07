SPL.gun("1009", 9, {
  okuma: `
## Bugünün haritası
Getiri ve risk bölümünü kapatıyoruz: **risk-getiri dengelemesi** ve beklenen getiriyi oluşturan **risk primleri** (vade, kredi, likidite, ilave risk primi), risksiz varlık eklenince ve borç kullanılınca portföyün getiri ve riski, son olarak **normal dağılımdan sapmalar** (çarpıklık, basıklık) ve **likidite**.

1. Risk-getiri dengelemesi (trade-off)
2. Beklenen getirinin yapı taşları: risk primleri
3. Risksiz varlık ve borçla portföyün getiri ve riski
4. Normal dağılım ve normallikten sapmalar
5. Likidite
6. Tarihsel not: 1950 öncesi risk anlayışı

---

## 1. Risk-getiri dengelemesi
- Beklenen risk ile getiri arasında **pozitif ilişki** vardır: etkin piyasalarda **yüksek risk almadan yüksek getiri elde etmek mümkün değildir**. ("Trade-off": bir şeyi kazanmak için başka bir şeyden fedakârlık etmek; Türkçesi **dengeleme**.)
- Yatırımcının **fazladan aldığı riske karşılık elde ettiği ek getiri: risk primi**.

## 2. Risk primleri
| Varlık | Beklenen getiri | Açıklama |
|---|---|---|
| **Hazine bonosu** | E(r) = **Nominal r_f** | Yalnız nominal risksiz faiz (reel risksiz faiz + beklenen enflasyon); **risk primi yok** varsayılır |
| **Devlet tahvili** | E(r_D) = Nominal r_f + **Vade primi** | Kredi riski yok; vade uzadıkça faiz değişiminin fiyatı etkilemesi riski |
| **Kurumsal tahvil** | E(r_K) = E(r_D) + **Kredi primi + Likidite primi** | Kredi riski taşır; işlem derinliği görece azdır |
| **Hisse senedi** | E(r_H) = E(r_K) + **İlave risk primi** | **En yüksek risk primi**; geri ödenmeme riskine ek risk faktörleri |

> [!ezber] Hisse için: E(r_H) = Nominal r_f + **Sistematik risk + Spesifik risk**
> En riskli varlığın risk primi = **Vade primi + Kredi primi + Likidite primi + İlave risk primi**

> [!bilgi] **Örnek 2.13:** Beklenen enflasyon %6, reel hazine bonosu getirisi %4 → **nominal r_f = %10**. 2 yıllık devlet tahvili %12,5 → **vade primi %2,5**; 2 yıllık kurumsal tahvil %14 → **kredi + likidite primi %1,5**; hisse %18 → **ilave risk primi %4**.

## 3. Risksiz varlık ve borç kullanımı
Risksiz varlığın standart sapması **sıfırdır**; riskli portföyle korelasyonu da sıfırdır. Bu yüzden portföy riski yalnız riskli kısmın ağırlığıyla ölçeklenir.

> [!ezber] Riskli portföy ağırlığı w ise: **E(r) = w × E(r_riskli) + (1 − w) × r_f**, **σ = w × σ_riskli**
> - **Risksiz varlık eklemek** (w < 1): getiri ve risk **azalır**.
> - **Risksiz faizle borç almak** (w > 1): getiri ve risk **artar** (kaldıraç).

> [!bilgi] **Örnek 2.12:** E = %20, σ = %25 olan riskli portföye %25 oranında %12 getirili risksiz varlık eklenirse: E(r) = 0,75 × 0,20 + 0,25 × 0,12 = **%18**; σ = 0,75 × 0,25 = **%18,75**.

## 4. Normal dağılım ve normallikten sapmalar
Ortalama-varyansla değerlendirme iki varsayıma dayanır: (1) **getirilerin normal dağıldığı** (en önemlisi) ve (2) piyasaların bilgi dağılımı ve **operasyonel** açıdan etkin olduğu.

> [!ezber] **Normal dağılımın üç özelliği:** (1) **ortalama = medyan (ortanca)**, (2) **ortalama ve varyansla tamamen tanımlanır**, (3) ortalaması etrafında **tamamen simetriktir**.

Gerçek hayatta getiriler normal dağılmaz; sapma iki şekilde ortaya çıkar:
- **Çarpıklık:** gözlemler ortalama etrafında simetrik dağılmaz. Getirilerin çoğu **sağ tarafta** toplanıyorsa **sola çarpık**, **sol tarafta** toplanıyorsa **sağa çarpık**.
- **Basıklık (şişkin kuyruklar):** olağandışı olayların olasılığı normal dağılımın varsaydığından **çok daha yüksektir**; uç getiriler riski artırır. Yatırımcılar basıklığın etkisini **riske maruz değer (value at risk)** gibi tekniklerle değerlendirir.

> [!dikkat] Çarpıklığın yönü kuyruğa göre adlandırılır: gözlemler **sağda** yığılırsa kuyruk solda kalır ve dağılım **sola çarpıktır**.

## 5. Likidite
Piyasaların **operasyonel etkinliğini** bozan temel unsur **likiditedir**.

> [!ezber] İşlem yapmanın üç temel maliyeti: (i) **aracılık komisyonu**, (ii) **alım/satım farkı**, (iii) **fiyat etkisi**.
> - Aracılık komisyonu pazarlığa bağlıdır; toplam işlem maliyetindeki **payı oldukça düşüktür**.
> - **Düşük likiditeli** hisselerde **alım/satım farkı yüksektir**.
> - **Fiyat etkisi:** verilen bir emre karşılık fiyatın nasıl hareket ettiği. Düşük miktarlı emirlerin, özellikle likit hisselerde, fiyat etkisi düşüktür.
> - Likidite, özellikle düşük likiditeli **gelişmekte olan ülkeler** için önemlidir.

## 6. Tarihsel not
**1950'li yıllara dek** risk kavramının net bir ifadesi yoktur. Risk, portföydeki **varlık çeşidi artırılarak** azaltılabilen bir kavram sayılmış; çeşitlendirmenin iyiliğinin ölçütü **varlık sayısı** olarak görülmüştür. Getiri ve riskin formüle edilmesi ve en iyi biçimde birleştirilmesi zamanla finans teorisinin merkezine yerleşmiştir (sonraki bölümler).
`,
  sorular: [
    {
      s: "Notlara göre yatırımcının **fazladan aldığı riske karşılık elde ettiği ek getiriye** ne ad verilir?",
      c: ["Reel getiri", "Risk primi", "Nominal risksiz faiz", "Vergi sonrası getiri", "Fiyat etkisi"],
      d: 1,
      a: "Risk ile beklenen getiri arasında pozitif ilişki vardır; yatırımcının fazladan aldığı riske karşılık elde ettiği ek getiriye **risk primi** denir.",
      k: "1009 resmi not s. 35"
    },
    {
      s: "Notlara göre **kurumsal tahvilin** beklenen getirisi, aynı vadeli devlet tahvilinin beklenen getirisine hangi primler eklenerek bulunur?",
      c: ["Vade primi ve enflasyon primi", "Yalnızca ilave risk primi", "Kredi primi ve likidite primi", "Sistematik risk ve spesifik risk", "Hiçbir prim eklenmez"],
      d: 2,
      a: "Kurumsal tahviller devlet tahvillerine göre **kredi riski** taşır ve **işlem derinlikleri** görece azdır: E(r_K) = E(r_D) + **kredi primi + likidite primi**. Vade primi zaten devlet tahvilinin getirisinde vardır.",
      k: "1009 resmi not s. 35"
    },
    {
      s: "Beklenen enflasyon **%5**, reel hazine bonosu getirisi **%3**, 2 yıllık devlet tahvili getirisi **%10**, aynı vadeli kurumsal tahvil getirisi **%11,5** ve hisse senedi getirisi **%16**'dır. Notlardaki yaklaşıma göre hisse senedinin **ilave risk primi** kaçtır?",
      c: ["%1,5", "%2,0", "%6,0", "%8,0", "%4,5"],
      d: 4,
      a: "Nominal r_f = %5 + %3 = %8; vade primi = %10 − %8 = %2; kredi + likidite primi = %11,5 − %10 = %1,5; ilave risk primi = %16 − %11,5 = **%4,5**. %8 hissenin toplam risk primidir (%16 − %8).",
      k: "1009 resmi not s. 35-36"
    },
    {
      s: "Beklenen getirisi **%16** ve standart sapması **%20** olan riskli bir portföyün **%40**'ı yerine getirisi **%10** olan risksiz varlık konuluyor. Yeni portföyün beklenen getirisi ve riski nedir?",
      c: ["%13,6 ve %12,0", "%13,6 ve %20,0", "%16,0 ve %12,0", "%12,4 ve %8,0", "%14,0 ve %16,0"],
      d: 0,
      a: "E(r) = 0,60 × 16 + 0,40 × 10 = **%13,6**. Risksiz varlığın standart sapması sıfır olduğu için σ = 0,60 × 20 = **%12**.",
      k: "1009 resmi not s. 36"
    },
    {
      s: "Beklenen getirisi **%18**, riski **%25** olan bir portföye yatırımcı özkaynağının **%20**'si kadar **%8** faizle (risksiz oran) borç ekliyor. Beklenen getiri ve risk ne olur?",
      c: ["%21,6 ve %25", "%20,0 ve %30", "%18,0 ve %30", "%19,6 ve %20", "%20,0 ve %25"],
      d: 1,
      a: "E(r) = 1,20 × 0,18 − 0,20 × 0,08 = 0,216 − 0,016 = **%20**. Risksiz borcun standart sapması sıfır olduğu için σ = 1,20 × 25 = **%30**. Kaldıraç getiriyi de riski de artırır.",
      k: "1009 resmi not s. 35"
    },
    {
      s: "Aşağıdakilerden hangisi **normal dağılımın** özelliklerinden biri **değildir**?",
      c: ["Ortalama ile medyan birbirine eşittir", "Ortalama ve varyansla tamamen tanımlanabilir", "Ortalaması etrafında tamamen simetriktir", "Olağandışı olayların olasılığı yüksektir", "Getiriler normal dağılıyorsa ortalama ve varyans yeterlidir"],
      d: 3,
      a: "Normal dağılımda ortalama = medyan, dağılım ortalama ve varyansla tamamen tanımlanır ve simetriktir. Olağandışı olayların olasılığının normal dağılımın varsaydığından **yüksek** olması ise normallikten bir sapmadır: **basıklık (şişkin kuyruklar)**.",
      k: "1009 resmi not s. 36-37"
    },
    {
      s: "Getiri gözlemlerinin çoğu dağılımın **sağ tarafında** toplanıyorsa dağılım için notlarda ne denir?",
      c: ["Sağa çarpık", "Şişkin kuyruklu", "Simetrik", "Normal", "Sola çarpık"],
      d: 4,
      a: "Notlara göre getirilerin çoğu **sağ tarafta** toplanıyorsa **sola çarpık**, sol tarafta toplanıyorsa **sağa çarpık** denir.",
      k: "1009 resmi not s. 37"
    },
    {
      s: "İşlem yapmanın üç temel maliyeti içinde **payı oldukça düşük** olan ve pazarlığa bağlı olarak değişen maliyet hangisidir?",
      c: ["Fiyat etkisi", "Alım/satım farkı", "Aracılık komisyonu", "Likidite primi", "Vade primi"],
      d: 2,
      a: "İşlemin üç temel maliyeti aracılık komisyonu, alım/satım farkı ve fiyat etkisidir. **Aracılık komisyonu** pazarlığa bağlıdır ve toplam işlem maliyeti içindeki payı oldukça düşüktür. Düşük likiditeli hisselerde ise alım/satım farkı yüksektir.",
      k: "1009 resmi not s. 37"
    }
  ]
});
