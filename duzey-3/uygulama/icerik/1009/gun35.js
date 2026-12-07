SPL.gun("1009", 35, {
  okuma: `
## Bugünün haritası
Mutlak performansın kalanı (**Sortino**, **Jensen alfası**, **değerlendirme ölçütü**) ve göreceli performansın iki aracı: **bilgi ölçütü** ve **yakalama ölçütü**.

1. Sortino ölçütü
2. Farksal getiri: Jensen alfası
3. Değerlendirme ölçütü (appraisal ratio)
4. Bilgi ölçütü (information ratio)
5. Yakalama ölçütü (capture ratio)

---

## 1. Sortino ölçütü
- Standart sapma **simetriktir**: olumlu ve olumsuz oynaklığı aynı sayar. Getiriler normal dağılmadığında, özellikle **sola çarpık** (negatif çarpıklık) dağılımda riski olduğundan **düşük** gösterebilir.

> [!ezber] **Sortino = (r_p − r_t) / σ′_p**
> - Payda: yalnızca **hedef getirinin altındaki** sapmalardan hesaplanan **yarı standart sapma** (aşağı yönlü risk).
> - Pay: risksiz faiz **değil**, yatırımcının **hedef getirisi (r_t)** kullanılır.
> - Serbest fonlar (hedge funds), emtia ticareti fonları, opsiyon yazan stratejiler gibi getirisi **kasıtlı olarak asimetrik** alternatif yatırımlarda Sharpe'tan çok daha uygundur.

- Örnek (s. 205-206): 10 yıllık getiriler, ortalama %5,6, hedef %5. Hedefin altındaki sapmaların kareleri toplamı 0,0057 → σ′ = √(0,0057 / 10) ≈ **%2,39** → Sortino = (5,6 − 5) / 2,39 ≈ **0,25**. (Kareler toplamı tüm gözlem sayısına, yani 10'a bölünür.)

## 2. Farksal getiri: Jensen alfası (Michael Jensen, 1968)
- Geçmiş (ex post) Menkul Kıymet Pazar Doğrusu ile ilgilidir. Soru: yatırımcı aynı riski (beta) **pasif** olarak, pazar portföyü ve risksiz faizle alsaydı ne kazanırdı?

> [!ezber] **Jensen alfası**
> E(r_p) = r_f + β_p × (r_m − r_f) → **α_p = r_p − E(r_p)**
> Regresyonla: r_p − r_f = α_p + β_p × (r_m − r_f) + e
> - α > 0 üstün, α < 0 düşük performans. Alfa yöneticinin **varlık seçme yeteneğini** ölçer.
> - Ekonomik olarak alfa, yatırımcının o yöneticiye ödemeye razı olması gereken **en yüksek yönetim ücretidir**.
> - Riski **beta** ile ölçtüğü için **iyi çeşitlendirilmiş** geniş portföylerin değerlendirmesine uygundur.

- Tablo 9.1'deki A portföyü: E(r) = 3 + 0,52 × (10 − 3) = %6,6; gerçekleşen %9 → α = **+%2,4**. B portföyü: E(r) = 3 + 1,5 × 7 = %13,5; gerçekleşen %11 → α = **−%2,5**.
- Regresyondaki **hata terimi** doğrunun veriye ne kadar uyduğunu gösterir; düşük hata iyi tanımlanmış ilişki demektir. Alfanın sıfırdan **anlamlı** farklı olup olmadığı istatistiksel olarak test edilir (şans mı, beceri mi?).

## 3. Değerlendirme ölçütü (appraisal ratio, Treynor-Black ölçütü, 1973)
> [!ezber] **D_p = α_p / σ(e)**
> Alfa ÷ **hata teriminin standart sapması (spesifik risk)**. Her birim spesifik riske karşılık elde edilen, sistematik riske göre düzeltilmiş artık getiriyi ölçer. Yüksek değer iyi yönetimi; alfanın şanstan çok **beceriden** geldiğini gösterir.
> Toplam varyans = sistematik varyans (β² × σ_m²) + spesifik varyans (σ_e²).

- **Örnek 9.1 (s. 208-209):** r_p = %12, σ_p = %15, β = 0,9, r_m = %10, σ_m = %13, r_f = %4.
  - 0,15² = (0,9 × 0,13)² + σ_e² → σ_e ≈ **%9,38** (sistematik %61, spesifik %39)
  - α = 0,12 − 0,04 − 0,9 × (0,10 − 0,04) = **%2,6**
  - D_p = 0,026 / 0,0938 ≈ **0,28**: pozitif ama sınırlı.
- Yatırımcı açısından: yönetici pasif stratejiden saparak portföye yüklediği **ilave sistematik olmayan riske** değecek kadar alfa yaratmış mı?

## 4. Bilgi ölçütü (information ratio)
> [!ezber] **B_p = (r_p − r_b) / σ(r_p − r_b)**
> Pay: referans portföye göre **ek (aktif) getiri**. Payda: ek getirinin standart sapması, yani **takip hatası (aktif risk)**.
> Yöneticinin referans portföyün üzerinde ne kadar **tutarlı (istikrarlı)** ek getiri yarattığını gösterir.

- Değerlendirme ölçütüne çok benzer ve bazen birinin yerine diğeri kullanılır. Fark: değerlendirme ölçütünde farksal getiri **regresyonla** bulunur; bilgi ölçütünde regresyon yapılmadan ek getiri doğrudan hesaplanır.
- **Örnek 9.2:** 24 aylık veriden takip hatası √(21,69 / 24) ≈ %0,95 aylık → yıllık %0,95 × √12 ≈ **%3,293**; yıllık getiriler %10,37 ve %11,80 → B = (10,37 − 11,80) / 3,293 ≈ **−0,43**.
- **Örnek 9.3:** Portföy 1 %12, aktif risk %2; Portföy 2 %10, aktif risk %3; referans %9 → B₁ = 3/2 = **1,50**, B₂ = 1/3 ≈ **0,33**. Portföy 1 toplam riski daha yüksek olsa da aktif riski düşük olduğu için göreceli performansı daha iyidir.
- Bilgi ölçütü **agresiflikten etkilenmez**: aktif ağırlıklar iki katına çıkarsa beklenen aktif getiri de takip hatası da iki katına çıkar, oran sabit kalır.
- **Takip hatası çok düşük ve bilgi ölçütü negatif** olan fonlar, endeksi kopyalayıp yüksek ücret kesen **gizli endeks (closet index)** fonları olabilir.

## 5. Yakalama ölçütü (capture ratio)
> [!ezber] **Yakalama ölçütü**
> U_c = portföyün yukarı yönlü performansı / referansın yukarı yönlü performansı
> D_c = portföyün aşağı yönlü performansı / referansın aşağı yönlü performansı
> **C = U_c / D_c**
> - U_c > 1: piyasa yükselirken referanstan **iyi**; D_c < 1: piyasa düşerken referanstan **iyi**.
> - C > 1: **konveks** getiri profili (pozitif asimetri), üstün performans; C < 1: **konkav** (negatif asimetri); C = 1: doğrusal (simetrik).

- Örnek (s. 212): yükseliş yıllarında portföy %45, referans %40 → U_c = **1,125**; düşüş yıllarında portföy −%16, referans −%24 → D_c ≈ **0,667**; C ≈ **1,68**.
- Notlar hesap kolaylığı için getirileri **basit toplamış**; literatüre göre çok dönemli hesapta getiriler **geometrik olarak bağlanmalıdır** (kümülatif bileşik getiri).
`,
  sorular: [
    {
      s: "Bir portföyün 4 yıllık getirileri **%12, %2, %9, %5**, yatırımcının hedef getirisi **%5**'tir. Notlardaki yönteme göre (kareler toplamı gözlem sayısına bölünerek) **Sortino ölçütü** yaklaşık kaçtır?",
      c: ["0,52", "0,67", "1,33", "2,00", "4,67"],
      d: 2,
      a: "Ortalama %7. Hedefin altındaki tek sapma 2 − 5 = −3 → σ′ = √(0,0009 / 4) = **%1,5** → Sortino = (7 − 5) / 1,5 ≈ **1,33**. Kareyi yalnız negatif gözlem sayısına (1) bölmek σ′ = %3 ve 0,67'yi; payda toplam standart sapmayı (%3,81) kullanmak 0,52'yi; hedefi düşmemek 4,67'yi verir.",
      k: "1009 resmi not s. 205-206"
    },
    {
      s: "**Sortino ölçütü** için aşağıdakilerden hangisi doğrudur?",
      c: ["Payda olarak getirilerin toplam standart sapmasını kullanır", "Artık getiriyi her zaman risksiz faiz oranına göre hesaplar", "Getirilerin normal dağıldığını varsayar", "Payda olarak portföyün betasını kullanır", "Yalnızca hedefin altındaki sapmaları risk sayar"],
      d: 4,
      a: "Sortino, yalnızca **hedef getirinin altındaki** sapmalardan hesaplanan yarı standart sapmayı (aşağı yönlü risk) kullanır ve artık getiriyi risksiz faize değil, **hedef getiriye** göre hesaplar. Bu yüzden serbest fonlar, emtia fonları ve opsiyon yazan stratejiler gibi asimetrik getirili yatırımlarda Sharpe'tan üstündür.",
      k: "1009 resmi not s. 205-206"
    },
    {
      s: "Risksiz faiz **%4**, pazar getirisi **%11**, portföyün betası **1,2** ve gerçekleşen getirisi **%14**'tür. Portföyün **Jensen alfası** kaçtır?",
      c: ["%0,80", "%1,60", "%3,00", "%5,60", "%10,00"],
      d: 1,
      a: "E(r_p) = 4 + 1,2 × (11 − 4) = %12,4 → α = 14 − 12,4 = **%1,60**. %3 betayı yok sayıp pazar getirisini çıkarmaktan, %0,80 risksiz faizi atlayıp 1,2 × 11'i çıkarmaktan, %5,60 beklenen getiriye r_f'yi eklememekten, %10 yalnızca r_f'yi çıkarmaktan gelir.",
      k: "1009 resmi not s. 206"
    },
    {
      s: "Notlara göre **Jensen alfasının** ekonomik anlamı nedir?",
      c: ["Yöneticiye ödenebilecek en yüksek yönetim ücreti", "Portföyün toplam riskine düşen birim getiri", "Portföyün referans portföyden sapmasının standart sapması", "Portföyün piyasa yükselirken referansa göre yakaladığı getiri", "Portföyün hedef getirinin altındaki sapmaları"],
      d: 0,
      a: "Jensen alfası, yaratılan farksal getirinin yatırımcı servetine **net katkısıdır** ve yatırımcının o yöneticiye ödemeye razı olması gereken **en yüksek yönetim ücretini** temsil eder. Aynı zamanda yöneticinin **varlık seçme yeteneğini** ölçer. Toplam riske düşen getiri Sharpe, sapmanın standart sapması takip hatasıdır.",
      k: "1009 resmi not s. 206-207"
    },
    {
      s: "Bir portföyün alfası **%3**, toplam standart sapması **%20**, betası **0,8**; piyasanın standart sapması **%15**'tir. Portföyün **değerlendirme ölçütü (appraisal ratio)** yaklaşık kaçtır?",
      c: ["0,15", "0,19", "0,25", "0,38", "1,17"],
      d: 1,
      a: "Spesifik varyans = 0,20² − (0,8 × 0,15)² = 0,04 − 0,0144 = 0,0256 → σ_e = **%16**. D_p = α / σ_e = 0,03 / 0,16 ≈ **0,19**. 0,15 toplam riske, 0,25 sistematik riske (0,12), 0,38 standart sapmaların farkına (0,08) bölmekten, 1,17 varyansa (0,0256) bölmekten gelir.",
      k: "1009 resmi not s. 207-209"
    },
    {
      s: "Referans portföyün getirisi **%10**'dur. X portföyü **%13** getiri ve **%6** takip hatası, Y portföyü **%11,5** getiri ve **%2** takip hatası elde etmiştir. **Bilgi ölçütüne** göre hangisi daha başarılıdır?",
      c: ["X; çünkü bilgi ölçütü 0,50, Y'ninki 0,75", "X; çünkü ek getirisi daha yüksek", "İkisi eşittir; çünkü ikisi de referansı geçmiştir", "Y; çünkü toplam getirisi daha düşük", "Y; çünkü bilgi ölçütü 0,75, X'inki 0,50"],
      d: 4,
      a: "B_X = (13 − 10) / 6 = **0,50**; B_Y = (11,5 − 10) / 2 = **0,75**. Y, aldığı aktif risk başına daha fazla ek getiri yaratmıştır; bilgi ölçütü yöneticinin referansın üzerinde ne kadar **tutarlı** ek getiri sağladığını gösterir. Ek getirinin büyüklüğü tek başına belirleyici değildir.",
      k: "1009 resmi not s. 209-210"
    },
    {
      s: "Aktif yönetildiğini iddia eden bir fonun **takip hatası çok düşük** ve **bilgi ölçütü negatif** çıkmıştır. Notlara göre bu fon için hangi teşhis konabilir?",
      c: ["Gizli endeks (closet index) fonu olabilir", "Çok agresif aktif pozisyonlar alan hisse seçici bir fondur", "Konveks getiri profiline sahip üstün bir fondur", "Sektör rotasyonu yapan, zamanlama odaklı bir fondur", "Bilgi ölçütü agresiflikle arttığı için pozisyonlarını büyütmelidir"],
      d: 0,
      a: "Takip hatası çok düşük (endekse çok yakın) ve bilgi ölçütü negatif (endeksin altında) olan fonlar, aslında yalnızca endeksi kopyalayan ve üzerine yüksek yönetim ücreti kesen **gizli endeks (closet index)** fonları olabilir. Bilgi ölçütü agresiflikten etkilenmez: aktif ağırlıklar iki katına çıkınca getiri de takip hatası da iki katına çıkar.",
      k: "1009 resmi not s. 211"
    },
    {
      s: "Piyasanın yükseldiği yıllarda bir portföy toplam **%30**, referans portföy **%25**; düştüğü yıllarda portföy **−%12**, referans **−%15** getiri sağlamıştır. **Yakalama ölçütü (C)** ve getiri profili hangisidir?",
      c: ["C = 0,67; konkav profil", "C = 0,96; doğrusal profil", "C = 1,20; konveks profil", "C = 1,50; konveks profil", "C = 1,50; konkav profil"],
      d: 3,
      a: "U_c = 30 / 25 = 1,20; D_c = −12 / −15 = 0,80 → C = 1,20 / 0,80 = **1,50**. C > 1 **konveks** getiri profili (pozitif asimetri) ve referansa göre üstün performans demektir: portföy yükselişte referanstan çok kazanmış (U_c > 1), düşüşte az kaybetmiştir (D_c < 1).",
      k: "1009 resmi not s. 211-212"
    }
  ]
});
