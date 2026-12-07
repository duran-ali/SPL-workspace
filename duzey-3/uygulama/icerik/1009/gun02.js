SPL.gun("1009", 2, {
  okuma: `
## Bugünün haritası
Paranın zaman değeri iki yönde hesaplanır: **gelecekteki değer (GD)** ve **bugünkü değer (BD)**. Bugün tek seferlik nakit akışlarını, birbirinden farklı nakit akışı serilerini ve eşit tutarlı serileri, yani **anüiteleri** çalışıyoruz.

1. Gelecekteki değer, bugünkü değer ve iskonto oranı
2. Nakit akışlarının sınıflandırılması
3. Bir defa gerçekleşen nakit akışı
4. Farklı nakit akışlarından oluşan seriler
5. Anüitenin gelecekteki değeri
6. Anüitenin bugünkü değeri

---

## 1. Temel kavramlar
- **Gelecekteki değer (GD):** bugünkü bir parasal büyüklüğün veri bir faiz oranı (r) üzerinden faiz kazandıktan sonra gelecekte ulaşacağı toplam değer.
- **Bugünkü değer (BD):** gelecekteki bir parasal büyüklüğün veri bir indirgeme (iskonto) oranıyla bugüne indirgenmiş değeri.
- **İskonto oranı:** gelecekteki bir parasal büyüklüğün bugünkü değerini hesaplamada kullanılan faiz oranı (r).

## 2. Nakit akışlarının sınıflandırılması
1. **Bir defa gerçekleşen nakit akışı** (bugün yapılacak bir ödeme, üç yıl sonra kazanılacak bir gelir)
2. **Seri hâlindeki nakit akışı**
   - dönemsel nakit akışları **birbirinden farklı**
   - dönemsel nakit akışları **birbirine eşit**

> [!ezber] **Anüite:** dönemsel aralıkları **eşit**, **aynı tutarda** ve **aynı yönde** olan nakit akışları serisi. Bunlarla ilgili zaman değeri hesaplarına **anüite hesaplamaları** denir.

- Birbirinden **farklı** nakit akışlarında her dönemin akışının zaman değerini **ayrı ayrı hesaplayıp toplamaktan başka yol yoktur**. **Eşit** akışlarda (anüite) seri **bir bütün olarak** formülle ele alınabilir.

## 3. Bir defa gerçekleşen nakit akışı
> [!ezber] **GDₜ = NA₀ × (1 + r)ᵗ**  **BD = NAₜ / (1 + r)ᵗ**

> [!bilgi] **Örnek 1.3 (GD):** 35.000 TL, yıllık bileşik %20, 10 yıl: 35.000 × 1,2¹⁰ ≈ **216.711 TL**. Hedef 200.000 TL olduğu için yatırımcı evi alabilir.
> **Örnek 1.4 (BD):** 4 ay sonra 1.500 TL gerekiyor, fon aylık %4 kazandırıyor: 1.500 / 1,04⁴ ≈ **1.282,2 TL** bugün yatırılmalı.

## 4. Farklı nakit akışlarından oluşan seriler
> [!ezber] **Gelecekteki değer:** NAGD = NA₁(1 + r)ⁿ⁻¹ + NA₂(1 + r)ⁿ⁻² + … + NAₙ(1 + r)⁰ = **Σ NAₜ × (1 + r)ⁿ⁻ᵗ**
> **Bugünkü değer:** BD = NA₁/(1 + r) + NA₂/(1 + r)² + … = **Σ NAₜ / (1 + r)ᵗ**

> [!bilgi] **Örnek 1.5 (GD):** Haziran, temmuz ve ağustos sonunda 400, 550 ve 600 TL biriktiriliyor, aylık %4: 400 × 1,04² + 550 × 1,04 + 600 = **1.604,64 TL**. Yalnız 1.600 TL'lik İspanya turuna yeter (İtalya 1.750, Fransa 1.900 TL).
> **Örnek 1.7 (BD):** 1., 2. ve 3. ay sonunda 100, 150 ve 125 TL, aylık %4: 100 × 0,9615 + 150 × 0,9246 + 125 × 0,8890 ≈ **345,96 TL**. Bu kadar borç verilebilir.

## 5. Anüitenin gelecekteki değeri
Bu yıl sonundan başlayarak 5 yıl boyunca her yıl sonu 10.000 TL, %10 faizli hesaba yatırılıyor:

| Yatırım yılı | Faiz kazandığı yıl | 5. yıl sonundaki değer |
|---|---|---|
| 1 | 4 | 10.000 × 1,1⁴ = 14.641 |
| 2 | 3 | 13.310 |
| 3 | 2 | 12.100 |
| 4 | 1 | 11.000 |
| 5 | 0 (faiz kazanmaz) | 10.000 |
| **Toplam** | | **61.051** (yatırılan 50.000) |

> [!ezber] **Anüitenin gelecekteki değeri (dönem sonu ödemeli):**
> **AGD = A × [(1 + r)ⁿ − 1] / r**
> A: dönemsel eşit nakit akışı, n: dönem sayısı, r: faiz oranı.

> [!bilgi] **Örnek 1.6:** Her ay 600 TL, aylık %4, 3 ay: 600 × (1,04³ − 1) / 0,04 = 600 × 3,1216 = **1.872,96 TL**. Bu tutar üç ülkenin turuna da yeter.

## 6. Anüitenin bugünkü değeri
> [!ezber] **Anüitenin bugünkü değeri (dönem sonu ödemeli):**
> **ABD = A × [1 − 1/(1 + r)ⁿ] / r**

> [!bilgi] **Örnek 1.8:** Üç ay boyunca her ay sonu 150 TL, aylık %4: 150 × (1 − 1/1,04³) / 0,04 = 150 × 2,7751 ≈ **416,26 TL**.

> [!dikkat] Formüllerdeki r, ödeme dönemiyle **aynı döneme** ait olmalıdır: aylık ödemede aylık oran, yıllık ödemede yıllık oran kullanılır.
`,
  sorular: [
    {
      s: "Gelecekteki bir parasal büyüklüğün **bugünkü değerini hesaplamada** kullanılan faiz oranına ne ad verilir?",
      c: ["Nominal faiz oranı", "Efektif yıllık faiz oranı", "Basit faiz oranı", "İskonto oranı", "Sürekli bileşik faiz oranı"],
      d: 3,
      a: "**İskonto (indirgeme) oranı**, gelecekteki bir parasal büyüklüğü bugüne indirgemek için kullanılan faiz oranıdır. Bugünkü değer, gelecekteki tutarın bu oranla bugüne indirgenmiş değeridir.",
      k: "1009 resmi not s. 6"
    },
    {
      s: "Bugün 20.000 TL'yi yıllık bileşik **%15** faizle **5 yıl** değerlendiren bir yatırımcının 5. yıl sonundaki birikimi yaklaşık kaç TL olur?",
      c: ["35.000 TL", "34.980 TL", "40.227 TL", "46.261 TL", "43.000 TL"],
      d: 2,
      a: "GD₅ = NA₀ × (1 + r)⁵ = 20.000 × 1,15⁵ = 20.000 × 2,0114 ≈ **40.227 TL**. 35.000 TL basit faizle bulunan tutardır (20.000 × 1,75).",
      k: "1009 resmi not s. 6-7"
    },
    {
      s: "6 ay sonra ihtiyaç duyulacak **5.000 TL**'yi sağlamak için aylık **%3** kazandıran bir fona bugün yaklaşık kaç TL yatırılmalıdır?",
      c: ["4.100 TL", "4.187 TL", "4.250 TL", "4.854 TL", "5.970 TL"],
      d: 1,
      a: "BD = NAₜ / (1 + r)ᵗ = 5.000 / 1,03⁶ = 5.000 / 1,1941 ≈ **4.187 TL**. 4.854 TL yalnız bir ay iskonto edilmiş tutardır; 5.970 TL ise gelecekteki değerdir.",
      k: "1009 resmi not s. 7"
    },
    {
      s: "Notlara göre bir nakit akışı serisinin **anüite** sayılması için hangi koşullar gerekir?",
      c: ["Eşit aralıklı, eşit tutarlı ve aynı yönlü olması", "Nakit akışlarının sonsuza kadar kesintisiz sürmesi", "Nakit akışlarının her dönem sabit oranda büyümesi", "Ödemelerin yalnızca dönem başlarında yapılması", "Faiz oranının dönemden döneme değişebilmesi"],
      d: 0,
      a: "Anüite, dönemsel aralıkları **eşit**, **aynı tutarda** ve **aynı yönde** olan nakit akışlarıdır. Sonsuza kadar süren seri perpetüite, sabit oranda büyüyen sonsuz seri ise büyüyen perpetüitedir.",
      k: "1009 resmi not s. 8"
    },
    {
      s: "Bir yatırımcı 1., 2. ve 3. ay sonlarında sırasıyla **200, 300 ve 400 TL** biriktirip aylık **%5** ile değerlendiriyor. 3. ay sonundaki birikimi kaç TL olur?",
      c: ["900,00 TL", "945,00 TL", "935,50 TL", "1.041,84 TL", "808,12 TL"],
      d: 2,
      a: "NAGD₃ = 200 × 1,05² + 300 × 1,05 + 400 × 1,05⁰ = 220,50 + 315 + 400 = **935,50 TL**. Son birikim faiz kazanmaz; ilk birikim iki ay faiz kazanır.",
      k: "1009 resmi not s. 8"
    },
    {
      s: "4 yıl boyunca **her yıl sonunda** 1.000 TL, yıllık %5 faizli bir hesaba yatırılıyor. 4. yıl sonunda hesapta kaç TL birikir?",
      c: ["4.000,00 TL", "4.200,00 TL", "4.525,63 TL", "4.310,13 TL", "3.545,95 TL"],
      d: 3,
      a: "AGD = A × [(1 + r)ⁿ − 1] / r = 1.000 × (1,05⁴ − 1) / 0,05 = 1.000 × 4,3101 ≈ **4.310,13 TL**. 3.545,95 TL bu anüitenin bugünkü değeridir; 4.525,63 TL ise dönem başı ödemeli olsaydı bulunurdu.",
      k: "1009 resmi not s. 9"
    },
    {
      s: "Bir borçlu 3 yıl boyunca **her yıl sonunda 500 TL** ödemeyi taahhüt ediyor. Yıllık iskonto oranı %5 ise bu ödemelerin bugünkü değeri yaklaşık kaç TL'dir?",
      c: ["1.500,00 TL", "1.428,57 TL", "1.576,25 TL", "1.296,03 TL", "1.361,62 TL"],
      d: 4,
      a: "ABD = A × [1 − 1/(1 + r)ⁿ] / r = 500 × (1 − 1/1,05³) / 0,05 = 500 × 2,7232 ≈ **1.361,62 TL**. 1.576,25 TL bu anüitenin 3. yıl sonundaki gelecekteki değeridir.",
      k: "1009 resmi not s. 11"
    },
    {
      s: "Dönemler itibarıyla **birbirinden farklı** nakit akışlarının bugünkü değeri nasıl bulunur?",
      c: ["Toplam tutar ortalama vadeye göre bir kez iskonto edilir", "Anüite formülü en büyük nakit akışına uygulanır", "Her akış ayrı ayrı iskonto edilip toplanır", "Nakit akışlarının basit ortalaması alınır", "Yalnızca son nakit akışı bugüne indirgenir"],
      d: 2,
      a: "Birbirinden farklı nakit akışlarında **her dönemin nakit akışının bugünkü değeri ayrı ayrı hesaplanıp toplanır**; bundan başka izlenecek yöntem yoktur. Yalnız eşit tutarlı akışlar (anüite) bir bütün olarak formülle ele alınabilir.",
      k: "1009 resmi not s. 7, 10"
    }
  ]
});
