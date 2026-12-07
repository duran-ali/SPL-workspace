SPL.gun("1009", 6, {
  okuma: `
## Bugünün haritası
Getiri hesabını gerçeğe yaklaştıran dört etken: **vergi**, **enflasyon (reel getiri)**, **giderler (brüt ve net getiri)** ve **borçlanma (kaldıraçlı getiri)**.

1. Vergi öncesi ve vergi sonrası getiri
2. Nominal getirinin bileşenleri ve reel getiri
3. Brüt getiri, net getiri ve yatırım giderleri
4. Kaldıraçlı getiri
5. Çözümlü örnekler

---

## 1. Vergi öncesi ve vergi sonrası getiri
- Vergiler elde edilen gerçek getiriyi **azaltır**. Menkul kıymetlerin iki gelir türü (sermaye kazancı ile kâr payı/faiz) **farklı şekillerde** vergilendirilir.
- Birçok ülkede **faiz geliri normal gelir gibi** vergilendirilir. Kâr payı bazı ülkelerde normal gelir gibi, bazılarında **daha düşük oranla** vergilendirilir; bazılarında yatırımcı türüne bağlı olarak **hiç vergi alınmaz**.

> [!ezber] **r_vs = r_vö × (1 − t)**  (t: getiriye uygulanan vergi oranı)

## 2. Reel getiri
> [!ezber] Nominal getirinin üç bileşeni: **reel risksiz faiz oranı (r_f)**, **enflasyon oranı (π)** ve **risk primi (RP)**.
> **(1 + r_nominal) = (1 + r_f) × (1 + π) × (1 + RP)**
> **(1 + r_reel) = (1 + r_f) × (1 + RP) = (1 + r_nominal) / (1 + π)**

- Reel getiri, nominal getirinin **enflasyondan arındırılmış** hâlidir; nominal getiri enflasyon oranıyla **iskonto edilerek** bulunur.
- Reel getiri gereklidir, çünkü (1) enflasyon **dönemden döneme** farklıdır ve (2) getiriler **yerel para birimiyle** hesaplandığı için **ülkeler arası** karşılaştırma ancak reel getiriyle yapılabilir.

> [!ezber] Yatırımcının vergiyi ödedikten sonra elinde kalan **vergi sonrası reel getiri**, yatırım kararı için **güvenilir bir kriterdir**. Ama vergi oranları yatırımcıdan yatırımcıya ve menkul kıymetten menkul kıymete değişir.

## 3. Brüt ve net getiri
- **Brüt getiri:** komisyonlar, yönetim ve idari giderler gibi **her türlü gider düşülmeden önceki** getiri.
- **Net getiri:** bu giderler **düşüldükten sonra** kalan getiri.

| Gider grubu | Kapsamı |
|---|---|
| **Alım/satım komisyonları** | Aracılara ödenen komisyonlar, düzenleyici kurumlara ödenen komisyonlar, vergi, resim, harç |
| **Portföy yönetim giderleri** | Portföy yönetim şirketine yapılan ödemeler |
| **İdari giderler** | Diğer yasal giderler, **saklama**, **denetim** ve **performans ölçümü** giderleri |

## 4. Kaldıraçlı getiri
Yatırımcı kendi fonuna ek olarak iki yolla yatırım yapabilir:
1. **Vadeli işlem sözleşmesi (futures) almak:** dayanak varlığın değerinin yalnız **küçük bir yüzdesini** yatırmak yeterlidir.
2. **Borç almak:** daha çok hisse senedi, tahvil ve gayrimenkul alımında kullanılır. Yatırılan fonun **yarısı borçla** sağlanırsa varlığın getirisi **iki katına** çıkar; ama gerçek getiri hesaplanırken **borç faizi unutulmamalıdır**.

> [!ezber] Özkaynağın w oranında borç kullanılırsa:
> **E(r) = r_varlık + w × (r_varlık − r_borç)** = (1 + w) × r_varlık − w × r_borç

## 5. Çözümlü örnekler
> [!bilgi] **Örnek 2.4:** Fon 1,30 TL'den alınmış, bir yıl sonra brüt fiyatı 1,68 TL; yönetim ücreti %0,95, vergi %10, enflasyon %9,15.
> - Brüt getiri = (1,68 − 1,30) / 1,30 = **%29,23**
> - Net getiri = %29,23 × (1 − %0,95) = **%28,95**
> - Vergi sonrası net getiri = %28,95 × (1 − %10) = **%26,06**
> - Vergi sonrası reel getiri = 1,2606 / 1,0915 − 1 = **%15,49**

> [!bilgi] **Örnek 2.5 (1):** Hissenin beklenen getirisi %15, özkaynağın %50'si oranında %10 faizle borç: E(r) = 0,15 + 0,50 × (0,15 − 0,10) = **%17,5** (veya 1,50 × 0,15 − 0,50 × 0,10).
> **Örnek 2.5 (2):** Hedef vergi sonrası %10, vergi %20 → gereken vergi öncesi getiri: 0,10 = R × 0,8 → **%12,5**. Yatırımın getirisi %12, borç faizi %6: 0,12 + w × 0,06 = 0,125 → **w ≈ %8,3** borç oranı.
`,
  sorular: [
    {
      s: "Vergi öncesi getirisi **%20** olan bir yatırımın getirisine **%15** vergi uygulanıyorsa vergi sonrası getiri yüzde kaçtır?",
      c: ["%5,0", "%17,0", "%23,0", "%18,5", "%3,0"],
      d: 1,
      a: "r_vs = r_vö × (1 − t) = %20 × (1 − 0,15) = **%17**. %5 ise vergi oranını getiriden çıkarma hatasıdır.",
      k: "1009 resmi not s. 25"
    },
    {
      s: "Nominal getirisi **%26,5** olan bir yatırımda dönemin enflasyon oranı **%10** ise reel getiri yüzde kaçtır?",
      c: ["%16,5", "%15,0", "%2,65", "%39,2", "%14,0"],
      d: 1,
      a: "Reel getiri, nominal getirinin enflasyonla iskonto edilmesiyle bulunur: (1 + r_reel) = 1,265 / 1,10 = 1,15 → **%15**. Basit çıkarma (%16,5) yaklaşık bir sonuçtur, notlardaki formülü vermez.",
      k: "1009 resmi not s. 25-26"
    },
    {
      s: "Reel risksiz faiz oranı **%3**, enflasyon **%10** ve risk primi **%5** ise notlardaki çarpımsal ilişkiye göre nominal getiri yaklaşık kaçtır?",
      c: ["%18,00", "%15,50", "%18,97", "%8,15", "%13,30"],
      d: 2,
      a: "(1 + r_nominal) = (1 + r_f) × (1 + π) × (1 + RP) = 1,03 × 1,10 × 1,05 = 1,18965 → **%18,97**. %18 bileşenlerin basit toplamıdır.",
      k: "1009 resmi not s. 25"
    },
    {
      s: "Notlara göre **saklama ve denetim giderleri** yatırım giderlerinin hangi grubunda yer alır?",
      c: ["Alım/satım komisyonları", "Portföy yönetim giderleri", "Kaldıraç maliyeti", "Vergi, resim ve harçlar", "İdari giderler"],
      d: 4,
      a: "**İdari giderler**; diğer yasal giderleri, **saklama**, **denetim** ve performans ölçümü giderlerini kapsar. Vergi, resim ve harçlar alım/satım komisyonları grubundadır; portföy yönetim şirketine ödemeler portföy yönetim gideridir.",
      k: "1009 resmi not s. 26"
    },
    {
      s: "Beklenen getirisi **%20** olan bir hisseye yatırım yapan kişi, özkaynağının **%40**'ı oranında **%12** faizle borç kullanıyor. Yatırımcının beklenen getirisi yüzde kaçtır?",
      c: ["%23,2", "%20,0", "%28,0", "%15,2", "%24,8"],
      d: 0,
      a: "E(r) = r_varlık + w × (r_varlık − r_borç) = 0,20 + 0,40 × (0,20 − 0,12) = 0,20 + 0,032 = **%23,2**. Alternatif: 1,40 × 0,20 − 0,40 × 0,12 = 0,232. %28 borç faizini yok sayar.",
      k: "1009 resmi not s. 27"
    },
    {
      s: "Bir yatırımcı vergi sonrası **%12** getiri hedefliyor ve **%20** vergiye tabi. Yatırımın beklenen getirisi **%13**, borçlanma faizi **%8**'dir. Yatırımcı özkaynağının yüzde kaçı oranında borç kullanmalıdır?",
      c: ["%20", "%25", "%30", "%40", "%50"],
      d: 3,
      a: "Gereken vergi öncesi getiri: 0,12 = R × (1 − 0,20) → R = %15. 0,13 + w × (0,13 − 0,08) = 0,15 → w × 0,05 = 0,02 → **w = %40**.",
      k: "1009 resmi not s. 27-28"
    },
    {
      s: "Vergi sonrası nominal getirisi **%21**, enflasyonu **%10** olan bir yatırımın vergi sonrası **reel** getirisi yüzde kaçtır?",
      c: ["%11,0", "%10,0", "%33,1", "%9,1", "%12,1"],
      d: 1,
      a: "(1 + r_reel) = (1 + 0,21) / (1 + 0,10) = 1,10 → **%10**. Notlara göre vergi sonrası reel getiri yatırım kararı için güvenilir bir kriterdir.",
      k: "1009 resmi not s. 26-27"
    },
    {
      s: "Notlara göre getirilerin **reel** olarak hesaplanmasının gerekçelerinden biri hangisidir?",
      c: ["Vergi oranlarının tüm yatırımcılar için aynı olması", "Brüt getiriden giderlerin düşülmesi gerekmesi", "Ülkeler arası karşılaştırma yapabilmek", "Nominal getirinin risk primini içermemesi", "Enflasyon oranının her dönem sabit kalması"],
      d: 2,
      a: "Getiriler yerel para birimleriyle hesaplandığı için **ülkeler arasında karşılaştırma** yapmak ve enflasyon **dönemden döneme farklı** olduğu için dönemleri karşılaştırmak için reel getiri gerekir. Nominal getiri risk primini içerir; vergi oranları ise yatırımcıya göre değişir.",
      k: "1009 resmi not s. 26"
    }
  ]
});
