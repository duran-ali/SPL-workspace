SPL.gun("1009", 30, {
  okuma: `
## Bugünün haritası
Faiz değişince tahvil fiyatı ne kadar oynar? Bugün bunun ölçüleri: **fiyat değişkenliğinin kuralları**, **Macaulay süresi**, **düzeltilmiş süre**, **DV01 (baz noktası değeri)**, **efektif süre**, **kısmi süre (KR01)** ve bankalar için **süre açığı**.

1. Tahvil fiyatında değişkenlik
2. Macaulay süresi ve özellikleri
3. Düzeltilmiş süre ile fiyat değişimi
4. Kuponsuz ve sonsuz tahvilde süre
5. DV01 ve efektif süre
6. Kısmi süre (KR01)
7. Süre açığı

---

## 1. Tahvil fiyatında değişkenlik
- Tahvil değeri dört faktöre bağlıdır: **nominal değer**, **kupon faizi**, **vade**, **pazar faizi**. En önemlisi **pazar faizidir**; tahvil değeri ile pazar faizi arasında **ters** ilişki vardır.
- Faiz değişimi yüzünden fiyatın değişmesine **tahvil fiyatı değişkenliği (volatilitesi)** denir.

> [!ezber] **Fiyat değişkenliğinin dört kuralı**
> - **Vade uzadıkça** faize duyarlılık artar; uzun vadeli tahvil kısa vadeliden daha çok etkilenir. Risk vadeyle **azalarak artar**.
> - Etki **simetrik değildir**: faizdeki bir **düşüşün** fiyata etkisi, aynı büyüklükteki artışın etkisinden **fazladır**.
> - Faiz riski **kupon faiziyle ters** ilişkilidir: **yüksek kuponlu** tahvil daha **az** tepki verir.

Tablo 8.2 (10 yıllık tahvil, iskonto oranı %8'den %10'a çıkıyor):

| Kupon | Değer (%8) | Değer (%10) | Değişim |
|---|---|---|---|
| %6 | 865,8 | 754,2 | −%13 |
| %9 | 1.067,1 | 938,5 | −%12 |
| %12 | 1.268,4 | 1.122,9 | −%11,5 |

Kupon yükseldikçe düşüş oranı **küçülüyor**. Anaparanın bugünkü değeri her üç tahvilde aynı (463,20 → 385,50).

## 2. Macaulay süresi
> [!ezber] **Macaulay süresi (MD)**
> Nakit akışlarının gerçekleşecekleri dönemle **ağırlıklı ortalaması**:
> MD = [Σ t × Cₜ / (1 + r)ᵗ] / P₀
> Her nakit akışının bugünkü değeri gerçekleştiği dönemle (t) çarpılır, toplanır ve tahvil fiyatına bölünür.

- **Örnek 8.9 (s. 174):** 10 yıllık, %8 kuponlu tahvil, faiz %10. Ağırlıklı toplam ≈ 6.177,8; fiyat ≈ 877,05 → MD = 6.177,8 / 877,05 ≈ **7,04 yıl**.

**Özellikleri**
- Kuponlu tahvilin süresi **vadesinden kısadır**: vade yalnızca anaparanın dönüşüyle ilgilidir, süre ara kuponları da hesaba katar.
- **Kupon faizi** arttıkça süre **kısalır** (ters ilişki).
- **Kuponsuz** tahvilin süresi **vadesine eşittir**.
- **Vadeye kadar verim** ile süre ters ilişkilidir: yüksek verim süreyi **kısaltır**.

> [!dikkat] Vade ile süre ilişkisi
> s. 175'te "vade ile süre arasında **ters** bir ilişki bulunur ve süre vadeye bağlı olarak **azalarak artar**" yazıyor; cümlenin iki yarısı birbiriyle çelişiyor (azalarak artmak, aynı yönlü bir ilişkidir). Genel kural, vade uzadıkça sürenin de uzaması, ama artışın giderek yavaşlamasıdır. Bu cümle sorularda kullanılmadı.

## 3. Düzeltilmiş süre ile fiyat değişimi
> [!ezber] **Düzeltilmiş süre (modified duration)**
> D_mod = MD / (1 + r); yılda iki kupon ödenirse D_mod = MD / (1 + r/2).
> Fiyattaki yaklaşık yüzde değişim: **ΔP / P = −D_mod × Δi** (eksi işareti ters ilişkiyi gösterir).

- Örnek: MD 7,04 → D_mod = 7,04 / 1,10 = **6,40**. Faiz 1 puan düşüp %9 olursa ΔP / P = −6,40 × (−0,01) = **+%6,4** → 877,05 × 0,064 ≈ **56,13 TL** artış, yeni fiyat ≈ **933,18 TL**.
- Bu yaklaşım **küçük** faiz değişimleri için geçerlidir; büyük değişimlerde konveksite gerekir (yarın).

## 4. Kuponsuz ve sonsuz tahvilde süre
- **Kuponsuz tahvil:** tek nakit akışı vadede olduğu için Macaulay süresi = **vade**. Örnek: 3 yıllık kuponsuz tahvil, %15 → MD = **3**.
- Diğer özellikleri aynıyken kuponsuz tahvil **daha uzun süreli** olduğu için **piyasa riskine daha çok** açıktır. Kuponlu tahvilin süresi ve oynaklığı daha düşüktür, ama kuponlar yüzünden **yeniden yatırım riski** doğar.

> [!ezber] **Sonsuz kupon ödemeli tahvil** (vadesi ve anapara ödemesi yok)
> MD = (1 + r) / r. Örnek: tüm faizler %10 ise MD = 1,10 / 0,10 = **11 yıl** (kupon oranından bağımsız).

## 5. DV01 ve efektif süre
> [!ezber] **DV01 (baz noktası değeri, BPV)**
> Spot (gösterge) faizdeki **1 baz puanlık** değişimin tahvil fiyatına etkisi:
> DV01 = (ΔP⁺ + ΔP⁻) / 2 ya da BPV = **D_mod × P × 0,0001**
> **Para durasyonu** olarak da bilinir.

- Örnek: 5 yıllık, %10 kuponlu tahvil, eğri yatay %12 → P₀ = 92,7904; %11,99'da 92,8247, %12,01'de 92,7561 → DV01 ≈ **0,0343**. D_mod 3,69 ile: 3,69 × 92,7904 × 0,0001 ≈ 0,0343.
- **Örnek 8.10:** 1 yıllık, %6 kuponlu (6 ayda bir) tahvil, verim %5 → P₀ ≈ 100,96, DV01 ≈ **0,01**.

> [!ezber] **Efektif süre**
> EFF = (P⁻ − P⁺) / (2 × ΔY × P₀); P⁻ faiz düşünce, P⁺ faiz artınca fiyat.
> Faizlerde **paralel** değişime duyarlılığı ölçer; **nakit akışları belirsiz** olduğunda, örneğin **alım/satım opsiyonlu** karmaşık tahvillerde geleneksel süre yerine kullanılır. Geleneksel tahviller için de kullanılabilir.

- **Örnek 8.11 (s. 178):** 10 milyon TL'lik portföy; faiz %4,50 iken 10,22, %5,50 iken 9,80 milyon → EFF = (10,22 − 9,80) / (2 × 0,005 × 10) = **4,2**.

> [!dikkat] s. 177'deki efektif süre örneği
> Metin "1 baz puanlık değişim" diyor, ama hesapta faizler %19,9 / %20,1 ve ΔY = **0,001** (yani **10 baz puan**) kullanılıyor; sonuç (3 yıllık kuponsuz tahvil, %20) **2,50**. Sonuç ΔY = 0,001 ile tutarlı; "1 baz puan" ifadesi hatalı.

## 6. Kısmi süre (key rate duration)
- Getiri eğrisi çoğu zaman **paralel** kaymaz (2 yıllık faiz 50, 10 yıllık 100 baz puan değişebilir). Bu durumda duyarlılık **kısmi süre (KR)** ile ölçülür: **her vadedeki spot faizin** ayrı ayrı değişiminin fiyata etkisi. Paralel olmayan hareketlere karşı **hedge** için önemlidir.
- **KR01:** o vadedeki faizin 1 baz puan değişiminin etkisi. **Tüm KR01'lerin toplamı DV01'e eşittir**; yani KR01'ler DV01'i vadelere ayrıştırır.
- Örnek: eğri yatay %10, 3 yıllık %8 kuponlu tahvil (P₀ = 95,0263): KR01₁ = 0,0007, KR01₂ = 0,0012, KR01₃ = 0,0221 → DV01 = **0,024**.
- Uzun vadeli tahvilde (30 yıl → 30 KR01) her vade ayrı hesaplanmaz; piyasada genellikle **2, 5, 10 ve 30 yıl** anahtar vadedir, aradakiler **doğrusal enterpolasyonla** bulunur. Örnek: KR01₂ = 7, KR01₅ = 9 → KR01₄ = (1/3) × 7 + (2/3) × 9 ≈ **8,33**.
- **Örnek 8.12:** 3 yıllık kuponsuz tahvil, yarı yıllık verim %10 → P₀ = 100 / 1,05⁶ ≈ 74,62; KR01₃ ≈ **0,02**.

## 7. Süre açığı (duration gap)
- Bir portföyde (özellikle bir finansal kurumun bilançosunda) **varlık ve yükümlülük süreleri arasındaki uyumsuzluk**. Kapatmak için türev araçlar ya da geleneksel varlıklar kullanılır.

> [!ezber] **Süre açığının işareti**
> BPV_gap = BPV_L − BPV_A (BPV = değer × (−süre) × 0,0001)
> - **Pozitif açık:** varlık süresi > yükümlülük süresi → **faiz artışı** riski ağır basar; faiz yükselince varlıklar daha hızlı değer kaybeder.
> - **Negatif açık:** yükümlülük süresi > varlık süresi → **faiz düşüşü** riski ağır basar; faiz düşünce yükümlülüklerin değeri varlıklardan daha çok artar.

- Örnek (s. 180): yükümlülükler 10 milyon TL ve süre 9 → BPV_L = **−9.000 TL**; varlıklar 12 milyon TL ve süre 6 → BPV_A = **−7.200 TL**; açık = −9.000 + 7.200 = **−1.800** → **negatif**: banka faiz **düşüşlerine** karşı kırılgandır; faiz düşerse özkaynak azalır.

> [!dikkat] Süre açığı örneğindeki tutarlar
> Notlar 100 baz puanlık düşüşte değişimleri −9.000 × −0,01 = 90 TL, 72 TL ve 18 TL olarak hesaplıyor. BPV zaten **1 baz puan** başına tutar olduğu için 100 baz puanlık etki 100 ile çarpılarak bulunmalıdır (yaklaşık 900.000, 720.000 ve 180.000 TL). Sonucun **yönü** (özkaynak azalır) doğrudur; tutarlar sorularda kullanılmadı.
`,
  sorular: [
    {
      s: "Tahvil fiyatı değişkenliğine ilişkin aşağıdaki ifadelerden hangisi **yanlıştır**?",
      c: ["Vade uzadıkça tahvilin faiz değişimine duyarlılığı artar", "Faizdeki bir düşüşün fiyata etkisi, aynı büyüklükteki artışın etkisinden fazladır", "Düşük kuponlu tahviller faiz değişimine yüksek kuponlulardan daha az tepki verir", "Vadeye kalan süre uzadıkça faiz oranı riski azalarak artar", "Tahvil değeri ile pazar faizi arasında ters yönlü bir ilişki vardır"],
      d: 2,
      a: "Faiz riski **kupon faiziyle ters** ilişkilidir: **yüksek kuponlu** tahvil daha **az** tepki verir. Tablo 8.2'de %8'den %10'a çıkışta %6 kuponlu tahvil %13, %12 kuponlu tahvil %11,5 değer kaybeder. Diğer ifadelerin hepsi notlardaki kurallardır.",
      k: "1009 resmi not s. 173-174"
    },
    {
      s: "3 yıl vadeli, yıllık %10 kupon ödeyen, 100 TL nominal değerli tahvilin vadeye kadar verimi %10'dur (fiyatı 100 TL). Bu tahvilin **düzeltilmiş süresi** yaklaşık kaçtır?",
      c: ["2,00", "2,49", "2,74", "3,00", "3,01"],
      d: 1,
      a: "Macaulay süresi = (1 × 9,09 + 2 × 8,26 + 3 × 82,64) / 100 ≈ 273,55 / 100 ≈ **2,74 yıl**. Düzeltilmiş süre = 2,74 / 1,10 ≈ **2,49**. 2,74 Macaulay süresinin kendisi, 3,00 vade, 3,01 ise 1,10'a bölmek yerine çarpmaktan gelir; 2,00 dönemlerin basit ortalamasıdır.",
      k: "1009 resmi not s. 174-175"
    },
    {
      s: "Fiyatı **950 TL** ve düzeltilmiş süresi **5** olan bir tahvilde piyasa faizi **0,5 puan düşerse** (Δi = −0,005), düzeltilmiş süreye göre yeni fiyat yaklaşık kaç TL olur?",
      c: ["902,50", "926,25", "945,25", "973,75", "997,50"],
      d: 3,
      a: "ΔP / P = −D_mod × Δi = −5 × (−0,005) = +%2,5 → 950 × 0,025 = 23,75 TL artış → **973,75 TL**. 926,25 işaret hatası (faiz düşünce fiyat artar); 997,50 Δi'yi 1 puan almaktan, 902,50 ikisini birden yapmaktan gelir.",
      k: "1009 resmi not s. 175"
    },
    {
      s: "Nominal değeri 100 TL olan, yıllık %5 **sonsuz kupon** ödeyen bir tahvilde tüm vadelerde faiz oranı **%8** ise Macaulay süresi kaç yıldır?",
      c: ["13,5", "Sonsuz, çünkü tahvilin vadesi yoktur", "12,5", "20", "21"],
      d: 0,
      a: "Sonsuz kupon ödemeli tahvilde MD = (1 + r) / r = 1,08 / 0,08 = **13,5 yıl**; kupon oranı formüle girmez. Vadesi olmasa da süresi sonludur. 12,5 yalnızca 1/r, 20 = 100/5, 21 ise r yerine kupon oranını (1,05/0,05) kullanmaktan gelir.",
      k: "1009 resmi not s. 176"
    },
    {
      s: "Macaulay süresi **4,4 yıl**, vadeye kadar verimi **%10** ve fiyatı **95 TL** olan bir tahvilin **baz noktası değeri (BPV)** yaklaşık kaçtır?",
      c: ["0,0380", "0,0418", "0,0950", "0,3800", "3,8000"],
      d: 0,
      a: "Önce D_mod = 4,4 / 1,10 = 4. BPV = D_mod × P × 0,0001 = 4 × 95 × 0,0001 = **0,0380 TL**. 0,0418 Macaulay süresini doğrudan kullanmaktan, 0,3800 ve 3,8000 baz puanı 0,001 ya da 0,01 almaktan gelir.",
      k: "1009 resmi not s. 176-177"
    },
    {
      s: "Değeri 20 milyon TL olan bir tahvil portföyü, faizler 100 baz puan düşünce **20,90**, 100 baz puan artınca **19,15** milyon TL oluyor. Portföyün **efektif süresi** yaklaşık kaçtır?",
      c: ["2,19", "4,38", "8,75", "43,75", "87,50"],
      d: 1,
      a: "EFF = (P⁻ − P⁺) / (2 × ΔY × P₀) = (20,90 − 19,15) / (2 × 0,01 × 20) = 1,75 / 0,4 ≈ **4,38**. Paydadaki 2'yi unutmak 8,75'i, ΔY'yi 0,001 almak 43,75 ya da 87,50'yi verir. Efektif süre özellikle opsiyonlu tahviller gibi nakit akışı belirsiz araçlarda kullanılır.",
      k: "1009 resmi not s. 177-178"
    },
    {
      s: "Bir tahvilin anahtar vadelerdeki duyarlılıkları **KR01₂ = 6** ve **KR01₅ = 12** baz puandır. Doğrusal enterpolasyonla **4 yıllık** faize duyarlılık (KR01₄) kaçtır?",
      c: ["6,00", "8,00", "9,00", "10,00", "12,00"],
      d: 3,
      a: "KR01₄ = [(5 − 4)/(5 − 2)] × 6 + [(4 − 2)/(5 − 2)] × 12 = 2 + 8 = **10**. 4 yıl 5 yıla daha yakın olduğu için 5 yıllık değere daha çok ağırlık verilir. Ağırlıkları ters çevirmek 8'i, basit ortalama 9'u verir.",
      k: "1009 resmi not s. 179"
    },
    {
      s: "Bir bankanın yükümlülükleri 50 milyon TL (ortalama süre 4), varlıkları 60 milyon TL'dir (ortalama süre 5). BPV_gap = BPV_L − BPV_A formülüne göre süre açığı ve banka için ağır basan risk hangisidir?",
      c: ["Negatif açık; faiz düşüşü riski", "Negatif açık; faiz artışı riski", "Pozitif açık; faiz düşüşü riski", "Açık yoktur; banka faiz riskine kapalıdır", "Pozitif açık; faiz artışı riski"],
      d: 4,
      a: "BPV_L = 50 milyon × (−4) × 0,0001 = −20.000; BPV_A = 60 milyon × (−5) × 0,0001 = −30.000. Açık = −20.000 − (−30.000) = **+10.000 → pozitif**. Varlık süresi yükümlülük süresinden uzun olduğu için **faiz artışı** riski ağır basar: faiz yükselince varlıklar daha hızlı değer kaybeder.",
      k: "1009 resmi not s. 179-180"
    }
  ]
});
