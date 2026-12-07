SPL.gun("1009", 5, {
  okuma: `
## Bugünün haritası
Fon yöneticilerini adil karşılaştırmak için kullanılan **zaman ağırlıklı getiri**, farklı vadeli getirileri karşılaştırılabilir kılan **yıllıklandırılmış getiri**, geleceğe dönük **beklenen getiri** ve **portföy getirisi**.

1. Zaman ağırlıklı getiri ve üç adımı
2. Para ağırlıklı mı, zaman ağırlıklı mı?
3. Yıllıklandırılmış getiri
4. Beklenen getiri
5. Portföy getirisi

---

## 1. Zaman ağırlıklı getiri
- Portföy performansı ölçülürken yatırımcıların para ekleme ve çekme **tarihlerinin hesaplamayı etkilememesi** istenir. Yatırımcıların nakit hareketleri **portföy yöneticisinin kontrolünde olmadığı** için performans analizinde para ağırlıklı getiri tercih edilmez.
- Halka açık portföylerin performansını değerlendirirken, fon yöneticilerini **objektif karşılaştırmak** için kullanılan temel ölçü **zaman ağırlıklı getiridir**.

> [!ezber] **Üç adım:**
> 1. **Alt dönemleri belirle:** önemli bir nakit giriş/çıkışının olduğu her tarih ölçüm dönemini böler; her büyük giriş/çıkıştan hemen önce portföyün piyasa değeri hesaplanır.
> 2. **Alt dönem getirilerini hesapla** (elde tutma dönemi getirisi, ETSG): r = (dönem sonu değer − dönem başında yatırılan tutar) / dönem başında yatırılan tutar
> 3. **Bağla:** R_TW = (1 + r₁)(1 + r₂)…(1 + r_k) − 1. Süre bir yıldan uzunsa yıllık zaman ağırlıklı getiriler **geometrik ortalamayla** birleştirilir.

> [!bilgi] **Örnek 2.1:** Dönem başındaki net giriş/çıkış, başlangıç değerine eklenerek "yatırılan tutar" bulunur.
> - **AçıkYZ:** çeyrek getirileri %20, %5, %12, −%10 → R_TW = 1,20 × 1,05 × 1,12 × 0,90 − 1 ≈ **%27,01**
> - **DerinYZ:** %10, %2, %8, %4 → R_TW = 1,10 × 1,02 × 1,08 × 1,04 − 1 ≈ **%26,02**
> Örneğin AçıkYZ'nin 1. çeyreği: başlangıç 4.000.000 + giriş 1.000.000 = 5.000.000 yatırılan; bitiş 6.000.000 → r₁ = %20.

## 2. Hangisi ne zaman?
| Amaç | Uygun ölçü |
|---|---|
| Bir **fon yöneticisinin ne kadar başarılı** olduğunu ölçmek (yatırımcının alım-satım günlerinden bağımsız) | **Zaman ağırlıklı getiri** |
| Belli bir yatırımcının **gerçekte kaç TL kazandığını** ve bunun yıllık bileşik oranını bulmak | **Para ağırlıklı getiri (İVO)** |

## 3. Yıllıklandırılmış getiri
Yatırım araçlarının vadeleri farklıdır; elde tutma dönemine göre hesaplanan getiriler **karşılaştırılamaz**. Karşılaştırma için tüm getiriler aynı bazda, en doğru yol olarak **yıllıklandırılmış getiri** ile ifade edilir.

> [!ezber] **r_yıllık = (1 + r_dönem)ᶜ − 1**  (c: yıl içindeki dönem sayısı)
> Aylık getiri **12**, haftalık **52**, günlük **365** kez faiz tahakkuk ettirilerek yıllıklandırılır.

> [!bilgi] - Aylık %1,2: 1,012¹² − 1 = **%15,39**
> - 20 günlük %0,8: 1,008^(365/20) − 1 = **%15,65**
> - 18 aylık %21 (bir yıldan uzun): 1,21^(12/18) − 1 = **%13,55**

- Aynı mantıkla haftalıklandırılmış getiri de bulunur: haftanın 5 iş günü varsayılırsa **r_haftalık = (1 + r_günlük)⁵ − 1**; yıllık getiriden haftalığa: **(1 + r_yıllık)^(1/52) − 1**.

> [!bilgi] **Örnek 2.2 (yıl = 360 gün):**
> | Yatırım | Yıllıklandırılmış getiri |
> |---|---|
> | 90 günlük hazine bonosu %3,25 | 1,0325⁴ − 1 = %13,65 |
> | Hisse, günlük %0,04 | 1,0004³⁶⁰ − 1 = **%15,49 (en yüksek)** |
> | 21 aylık devlet tahvili %24 | 1,24^(360/630) − 1 = %13,08 |
> | Emeklilik fonu, aylık %0,95 | 1,0095¹² − 1 = %12,01 |

## 4. Beklenen getiri
Yatırım kararları geleceğe dönüktür. Beklenen getiri, muhtemel getirilerin **olasılık dağılımının beklenen değeri**, yani farklı durumlardaki getirilerin olasılıklarla **ağırlıklı ortalamasıdır**.

> [!ezber] **E(r) = Σ rᵢ × pᵢ**  (rᵢ: i durumunun getirisi, pᵢ: gerçekleşme olasılığı)

> [!bilgi] **Örnek 2.3:** İyi (%50 olasılık, %15), orta (%30, %9), kötü (%20, −%5): E(r) = 0,50 × 0,15 + 0,30 × 0,09 + 0,20 × (−0,05) = **%9,2**.

## 5. Portföy getirisi
> [!ezber] **Rₚ = Σ wᵢ × Rᵢ**, **Σ wᵢ = 1**
> Portföy getirisi, araçların getirilerinin **ağırlıklı ortalamasıdır**. Varsayımlar: getiriler **tek dönemliktir**, dönem içinde **nakit akışı yoktur** ve **ağırlıklar sabittir**.

> [!bilgi] %30 Tüpraş (aylık %1,80) + %70 hazine bonosu (aylık %0,82): Rₚ = 0,30 × 1,80 + 0,70 × 0,82 ≈ **%1,11**.
`,
  sorular: [
    {
      s: "Halka açık portföylerin performansını değerlendirirken **fon yöneticilerini objektif olarak karşılaştırmak** için kullanılan temel getiri ölçüsü hangisidir?",
      c: ["Para ağırlıklı getiri", "Aritmetik ortalama getiri", "Zaman ağırlıklı getiri", "Beklenen getiri", "Kaldıraçlı getiri"],
      d: 2,
      a: "Yatırımcıların para ekleme/çekme kararları yöneticinin kontrolünde olmadığı için performans analizinde para ağırlıklı getiri tercih edilmez; yöneticileri objektif karşılaştırmak için **zaman ağırlıklı getiri** kullanılır.",
      k: "1009 resmi not s. 20"
    },
    {
      s: "Zaman ağırlıklı getiri hesabında **alt dönemler** nasıl belirlenir?",
      c: ["Takvim yılı on iki eşit aya bölünüp ay sonları esas alınarak", "Önemli her nakit giriş/çıkış tarihi bölme noktası alınarak", "Yalnızca temettü ödeme tarihleri esas alınarak", "Fonun en yüksek ve en düşük değer aldığı tarihler esas alınarak", "Yatırımcının seçtiği rastgele tarihler esas alınarak"],
      d: 1,
      a: "Portföye **önemli tutarda nakit giriş veya çıkışının olduğu her tarih** ölçüm dönemini bölen bir nokta olarak alınır ve her büyük giriş/çıkıştan hemen önce portföyün piyasa değeri hesaplanır.",
      k: "1009 resmi not s. 20-21"
    },
    {
      s: "Bir fonun iki alt dönemdeki elde tutma getirileri **%10** ve **%5**'tir. Fonun **zaman ağırlıklı** getirisi yüzde kaçtır?",
      c: ["%15,0", "%7,5", "%15,5", "%16,0", "%14,5"],
      d: 2,
      a: "Alt dönem getirileri birbirine bağlanır: R_TW = (1 + r₁)(1 + r₂) − 1 = 1,10 × 1,05 − 1 = **%15,5**. Basit toplam (%15) bileşik etkiyi yok sayar.",
      k: "1009 resmi not s. 21-22"
    },
    {
      s: "Bir yatırımcı belirli bir portföyde **gerçekte kaç TL kazandığını** ve bunun yıllık bileşik oranını öğrenmek istiyor. Hangi ölçü daha anlamlıdır?",
      c: ["Zaman ağırlıklı getiri (alt dönemlerin bileşimi)", "Aritmetik ortalama getiri", "Yıllıklandırılmış haftalık getiri", "Para ağırlıklı getiri (iç verim oranı)", "Portföyün beklenen getirisi"],
      d: 3,
      a: "Belli bir yatırımcının gerçekte ne kazandığını ölçmek için **para ağırlıklı getiri (iç verim oranı)** daha anlamlıdır. Fon yöneticisinin başarısını ölçmek için ise zaman ağırlıklı getiri kullanılır.",
      k: "1009 resmi not s. 22"
    },
    {
      s: "3 aylık getirisi **%4** olan bir yatırımın yıllıklandırılmış getirisi yaklaşık yüzde kaçtır?",
      c: ["%12,00", "%16,00", "%16,99", "%17,23", "%48,00"],
      d: 2,
      a: "Yılda 4 tane 3 aylık dönem vardır (c = 4): r_yıllık = 1,04⁴ − 1 ≈ **%16,99**. %16, getiriyi basitçe 4 ile çarpmanın sonucudur; bileşik etkiyi yok sayar.",
      k: "1009 resmi not s. 22-23"
    },
    {
      s: "**2 yıllık** getirisi **%21** olan bir yatırımın yıllıklandırılmış getirisi yüzde kaçtır?",
      c: ["%10,00", "%10,50", "%11,00", "%21,00", "%46,41"],
      d: 0,
      a: "Dönem bir yıldan uzun olduğunda üs 1/2 olur: r_yıllık = 1,21^(1/2) − 1 = 1,10 − 1 = **%10**. %10,50 getiriyi 2'ye bölme hatasıdır.",
      k: "1009 resmi not s. 23"
    },
    {
      s: "Bir hissenin getirisi ekonomi iyi giderse (%30 olasılık) **%20**, normal giderse (%50) **%10**, kötü giderse (%20) **−%10** olacaktır. **Beklenen getiri** yüzde kaçtır?",
      c: ["%6,7", "%10,0", "%11,0", "%9,0", "%7,0"],
      d: 3,
      a: "E(r) = Σ rᵢ × pᵢ = 0,30 × 20 + 0,50 × 10 + 0,20 × (−10) = 6 + 5 − 2 = **%9**. Olasılıkları dikkate almayan basit ortalama %6,7 verir.",
      k: "1009 resmi not s. 24"
    },
    {
      s: "Portföy getirisinin Rₚ = Σ wᵢRᵢ formülüyle hesaplanmasında hangisi **varsayılmaz**?",
      c: ["Ağırlıkların toplamının 1 olması", "Getirilerin tek dönemlik olması", "Ağırlıkların dönem boyunca sabit kalması", "Dönem içinde nakit akışı olmaması", "Getirilerin ilişkisiz olması"],
      d: 4,
      a: "Formülde ağırlıkların toplamı 1'dir; getiriler **tek dönemliktir**, dönem içinde **nakit akışı yoktur** ve **ağırlıklar sabittir**. Getirilerin ilişkisiz olması varsayılmaz; araçlar arasındaki ilişki portföy **getirisini** değil **riskini** etkiler.",
      k: "1009 resmi not s. 24-25"
    }
  ]
});
