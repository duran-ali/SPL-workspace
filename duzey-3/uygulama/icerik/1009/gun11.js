SPL.gun("1009", 11, {
  okuma: `
## Bugünün haritası
**Markowitz'in Ortalama-Varyans Modeli:** riski varyansla ölçer ve çeşitlendirmeyi merkeze koyar. **Etkin portföyleri** ve **etkin sınırı**, korelasyonun portföy riskine etkisini, **minimum risk portföyünü**, **optimal portföyün** seçimini, modele yöneltilen eleştirileri ve çeşitlendirmenin **matematiksel sınırını** öğreniyoruz.

1. Ortalama-Varyans Modeli (Markowitz, 1952)
2. Piyasa uygulaması: MSCI Dünya ve altın
3. Fırsat kümesi, etkin portföyler ve etkin sınır
4. Korelasyonun etkisi ve minimum risk portföyü
5. Optimal portföyün seçimi
6. Modelin katkısı ve eleştiriler
7. Çeşitlendirmenin sınırı: N varlıklı portföy

---

## 1. Ortalama-Varyans Modeli
- **1950'lere kadar** riskle beklenen getiri arasındaki etkileşim göz ardı edildi; "yatırım yapmanın tek yolu bir noktaya yoğunlaşmak", "çeşitlendirme ne yapacağını bilmediğini kabul etmek" gibi görüşler vardı. Bu yaklaşım fayda maksimizasyonunu **yalnız beklenen getiri** sorunu sayıyordu.
- **Harry Markowitz, 1952, "Portföy Seçimi":** yalnız getiriye bakan tek amaçlı karar süreciyle oluşturulan portföy **optimal olmaz**. Beklenen getiri **istenen**, getirinin varyansı **istenmeyen** bir şeydir.

> [!ezber] Markowitz modelinde risk istatistiksel bir ölçüt olan **varyansla** sayısallaştırılır. Varyansı azaltmanın en etkin yolu **çeşitlendirmedir**; çeşitlendirme modelin **en önemli noktasıdır**.

## 2. Piyasa uygulaması: MSCI Dünya ve altın
Ekim 2020 – Ekim 2025, 60 aylık veri; MSCI Dünya Fiyat Endeksi (1.320 hisse) ile altın arasındaki korelasyon **0,239** (oldukça düşük).

| | Ortalama getiri (aylık) | Standart sapma | Getiri/risk |
|---|---|---|---|
| MSCI Dünya | %0,95 | %4,18 | 0,227 |
| Altın | %1,44 | %4,18 | 0,343 |
| **Eşit ağırlıklı** | %1,19 | **%3,29** | **0,362** |

- Eşit ağırlıklı portföy, hisse endeksinden **daha yüksek getiriyi daha düşük riskle** sağlar. Altına göre getiri aylık 0,24 puan düşer ama risk belirgin azalır ve birim risk başına getiri yükselir.
- Altın ağırlığı değiştirildiğinde **beklenen getiri ağırlıklarla doğrusal** değişir; **standart sapma ise doğrusal değildir**: %50 altın ağırlığında **en düşük** (%3,29) olur, öncesinde azalır, sonrasında artar.

## 3. Etkin portföyler ve etkin sınır
- Piyasadaki varlıklardan oluşturulabilecek **tüm portföyler** yatırımcının **fırsat kümesidir**.
- Aynı riskte olan C ve D'den getirisi yüksek olan C; aynı getiride olan A ve B'den riski düşük olan A seçilir.

> [!ezber] **Etkin portföy:** belirli bir risk seviyesinde **en yüksek beklenen getiriyi** veya belirli bir beklenen getiri için **en düşük riski** sunan portföy. Etkin portföyleri birleştiren eğri: **etkin sınır**.

## 4. Korelasyonun etkisi ve minimum risk portföyü
| Korelasyon | Sonuç |
|---|---|
| **ρ = +1** | Portföy standart sapması, risklerin **ağırlıklı ortalamasına eşit**; çeşitlendirme faydası **yoktur** |
| **ρ = −1** | Varlıklar tamamen zıt hareket eder; uygun ağırlıklarla **risk tamamen sıfırlanabilir** |
| **−1 < ρ < 1** | Portföy riski, bileşenlerin ağırlıklı risk toplamından **düşüktür**; risk-getiri düzleminde sola kavisli (**konkav**) eğri |

**Minimum risk (varyans) portföyü:** risk-getiri eğrisinde standart sapmanın **en düşük** olduğu nokta; **etkin sınırın en solundaki başlangıç noktasıdır**. Portföy varyansının türevi sıfıra eşitlenerek bulunur:

> [!ezber] **w_C* = (σ_S² − σ_C σ_S ρ) / (σ_C² + σ_S² − 2σ_C σ_S ρ)**  w_S = 1 − w_C*

> [!bilgi] C: E = %12, σ = %18; S: E = %8, σ = %10; eşit ağırlık. Beklenen getiri korelasyon ne olursa olsun **%10**. Risk: ρ = 0,5 → **%12,3**; ρ = 0 → **%10,3**; ρ = −0,5 → **%7,8**. Korelasyon düştükçe **çeşitlendirmenin gücü artar** ve eğrinin derinliği büyür.

## 5. Optimal portföyün seçimi
Yatırımcı ulaşabileceği **en üstteki kayıtsızlık eğrisini** hedefler.

> [!ezber] **Optimal portföy**, **etkin sınır ile yatırımcının kayıtsızlık eğrisinin teğet olduğu** noktadadır. Riskten kaçınma derecesi farklı yatırımcıların optimal portföyleri farklıdır (Şekil 3.10'da A için Oa, B için Ob).

## 6. Modelin katkısı ve eleştiriler
- Beklenen getiri ve risk **ilk kez subjektif yargılardan bağımsız**, objektif kriterlerle, matematiksel ve istatistiksel yöntemlerle ölçülmüştür. Yatırımcılar, beklenen getiri ve tekil risk kadar önemli olan **kovaryans etkisini** fark etmiştir. Model, sonraki birçok risk modelinin **temel taşıdır**.

| Eleştiri grubu | İçerik |
|---|---|
| **1. Varsayımlar gerçekçi değil** | Getirilerin **normal dağıldığı**; yatırımcıların **aynı tek dönemlik** yatırım ufkuna sahip olduğu; akılcı birey tipi. En önemlisi **James Tobin**'in eleştirisi: yatırımcıların **yalnız riskli varlıklara** yatırım yaptığı varsayımı (→ Portföy Seçimi Teoremi) |
| **2. Tahmin ve teknik sorunlar** | Tüm varlık kombinasyonlarını analiz etmek ve her varlığın getiri, sapma ve **karşılıklı etkileşimlerini** tahmin etmek çok zordur; dönemin bilgisayarlarıyla zaman maliyeti büyüktür. Çözüm: **William F. Sharpe**'ın **Tek Endeks (Faktör) Modeli** |

## 7. Çeşitlendirmenin sınırı
Her varlığa eşit (1/N) yatırım yapılırsa:

> [!ezber] **σₚ² = (1/N) × ortalama varyans + [(N − 1)/N] × ortalama kovaryans**
> **N → ∞** iken birinci terim **sıfıra** gider: tekil varlıkların özel (**idiyosinkratik**) riski çeşitlendirmeyle yok edilir. İkinci terimin çarpanı **1'e** gider: portföy varyansı **ortalama kovaryansa** yakınsar. Çeşitlendirmeyle yok edilemeyen bu risk **sistematik risk (piyasa riski)** olarak adlandırılır.
`,
  sorular: [
    {
      s: "Markowitz'in 1952'de yayımlanan \"Portföy Seçimi\" çalışmasına göre **getirinin varyansını azaltmanın en etkin yöntemi** hangisidir?",
      c: ["Tek bir varlığa yoğunlaşmak", "Risksiz varlıkla borçlanmak", "Yüksek getirili varlıkları seçmek", "Çeşitlendirme", "Piyasa zamanlaması yapmak"],
      d: 3,
      a: "Markowitz modelinde risk **varyansla** ölçülür ve varyansı azaltmanın en etkin yöntemi **çeşitlendirmedir**; çeşitlendirme modelin en önemli noktasıdır. \"Bir noktaya yoğunlaşmak\" Markowitz öncesindeki görüştür.",
      k: "1009 resmi not s. 43"
    },
    {
      s: "Ortalama-Varyans Modeli'nde **etkin portföy** nasıl tanımlanır?",
      c: ["Fırsat kümesinde beklenen getirisi en düşük olan portföy", "Risksiz varlık içermeyen ve riskli varlıklardan oluşan her portföy", "Aynı riskte en yüksek getirili, aynı getiride en az riskli portföy", "Tüm varlıklara eşit ağırlık veren portföy", "Beklenen getirisi risksiz faize eşit portföy"],
      d: 2,
      a: "Belirli bir risk seviyesinde **en yüksek beklenen getiriyi** veya belirli bir beklenen getiri için **en düşük riski** içeren portföyler **etkin portföylerdir**; bunları birleştiren eğri **etkin sınırdır**.",
      k: "1009 resmi not s. 45"
    },
    {
      s: "İki varlık arasındaki korelasyon katsayısı **+1** ise portföy riski için ne söylenebilir?",
      c: ["Risk her zaman sıfırlanabilir", "Risk, risklerin ağırlıklı ortalamasına eşittir", "Portföy riski ağırlıklı ortalamanın altındadır", "Portföy riski, bileşenlerin risklerinin toplamının iki katıdır", "Portföy riski ağırlıklardan bağımsızdır"],
      d: 1,
      a: "ρ = +1'de portföy standart sapması, varlık risklerinin **ağırlıklı ortalamasına eşittir**; çeşitlendirme faydası yoktur. Riskin tamamen sıfırlanabilmesi ρ = −1 durumuna özgüdür.",
      k: "1009 resmi not s. 45"
    },
    {
      s: "Standart sapmaları **σ_C = %20** ve **σ_S = %10** olan, aralarındaki korelasyon **0** olan iki varlıkla kurulacak **minimum risk portföyünde** C'nin ağırlığı kaçtır?",
      c: ["%20", "%33", "%50", "%67", "%80"],
      d: 0,
      a: "w_C* = (σ_S² − σ_Cσ_Sρ) / (σ_C² + σ_S² − 2σ_Cσ_Sρ) = (0,01 − 0) / (0,04 + 0,01 − 0) = 0,01 / 0,05 = **%20**. Riski düşük olan S varlığına %80 ağırlık verilir.",
      k: "1009 resmi not s. 46"
    },
    {
      s: "C hissesi (E = %12, σ = %18) ve S hissesi (E = %8, σ = %10) ile **eşit ağırlıklı** portföy kuruluyor. Korelasyon **0,5'ten −0,5'e** düşerse portföyün beklenen getirisi ve riski nasıl değişir?",
      c: ["Getiri %10'da kalır, risk %12,3'ten %7,8'e iner", "Getiri %10'dan %8'e iner, risk değişmez", "Getiri ve risk birlikte düşer", "Getiri %10'da kalır, risk %7,8'den %12,3'e çıkar", "Getiri artar, risk değişmez"],
      d: 0,
      a: "Eşit ağırlıklı portföyün beklenen getirisi korelasyondan bağımsızdır: 0,5 × 12 + 0,5 × 8 = **%10**. Risk ise korelasyon düştükçe azalır: ρ = 0,5'te **%12,3**, ρ = 0'da %10,3, ρ = −0,5'te **%7,8**.",
      k: "1009 resmi not s. 46-47"
    },
    {
      s: "Ortalama-Varyans Modeli'ne göre bir yatırımcının **optimal portföyü** nerede oluşur?",
      c: ["Minimum risk portföyünde", "Etkin sınırın en sağ ucunda", "Fırsat kümesinin tam ortasındaki portföyde", "Etkin sınırın kayıtsızlık eğrisine teğet olduğu yerde", "Beklenen getirisi en yüksek olan tekil varlıkta"],
      d: 3,
      a: "Yatırımcı ulaşabileceği en üstteki kayıtsızlık eğrisini hedefler; bu yüzden optimal portföy **etkin sınır ile yatırımcının kayıtsızlık eğrisinin teğet olduğu** noktada oluşur. Riskten kaçınma derecesi farklı yatırımcıların optimal portföyleri de farklıdır.",
      k: "1009 resmi not s. 47-48"
    },
    {
      s: "Markowitz modelinin uygulamasındaki **tahmin ve hesaplama yükünü** azaltmaya yönelik çalışmalar içinde özel öneme sahip olan model hangisidir?",
      c: ["Tobin'in Portföy Seçimi Teoremi", "Keynes'in Likidite Tercihi Teorisi", "Gordon büyüme modeli", "Fama-French üç faktör modeli", "Sharpe'ın Tek Endeks Modeli"],
      d: 4,
      a: "Modeldeki veri tipini sadeleştirme ve işlem miktarını azaltma çabaları içinde **William F. Sharpe'ın Tek Endeks (Faktör) Modeli** özel öneme sahiptir; temel fikri sonradan varlık fiyatlama teorisinde de etkin rol oynamıştır. Tobin'in çalışması ise varsayımlara yönelik eleştiri grubundadır.",
      k: "1009 resmi not s. 48"
    },
    {
      s: "Eşit ağırlıklı bir portföyde varlık sayısı **N sonsuza** giderken portföy varyansı neye yakınsar?",
      c: ["Sıfıra", "Ortalama kovaryansa", "Varlıkların ortalama varyansına", "Risksiz faiz oranına", "En riskli varlığın varyansına"],
      d: 1,
      a: "σₚ² = (1/N) × ortalama varyans + [(N − 1)/N] × ortalama kovaryans. N → ∞ iken ilk terim sıfıra gider (özel risk yok olur), ikinci terimin çarpanı 1'e gider; portföy varyansı **ortalama kovaryansa** yakınsar. Bu risk sistematik risktir.",
      k: "1009 resmi not s. 48-49"
    }
  ]
});
