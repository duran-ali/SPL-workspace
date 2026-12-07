SPL.gun("1009", 17, {
  okuma: `
## Bugünün haritası
**Arbitraj Fiyatlama Teorisi (AFT)**: üç önermesi, arbitrajın dengeyi nasıl kurduğu, **iyi çeşitlendirilmiş portföy** kavramı, AFT'de **beta–beklenen getiri** ilişkisi ve arbitraj fırsatlarının sayısal örnekleri. Son olarak pazar portföyü tek faktör alındığında AFT'nin FVFM'ye nasıl benzediği.

1. AFT'nin üç önermesi
2. Arbitraj ve tek fiyat kanunu; risk–getiri argümanına karşı arbitraj argümanı
3. İyi çeşitlendirilmiş portföyler
4. AFT örnekleri: faktör primi, arbitraj, risk ayrıştırması
5. Beta ve beklenen getiri; arbitraj fırsatı grafikleri
6. Pazar portföyü ve tek faktör modeli; AFT'nin esnekliği

---

## 1. AFT'nin üç önermesi
AFT, getirilerin (önceki günde tanımlanan koşulları sağlayan) bir faktör modeliyle oluştuğu durumda **beklenen getirilerin nasıl belirlendiğini** açıklar. Ross'un AFT'si de FVFM gibi bir MKPD'ye ulaşır; ancak **metodolojisi farklıdır**.

> [!ezber] **AFT'nin üç önermesi**
> 1. Menkul kıymet getirileri bir **faktör modeli** ile ifade edilebilir.
> 2. Şirkete özgü riski çeşitlendirmeyle (tamamen ya da büyük ölçüde) yok etmeye yetecek **sayıda menkul kıymet** vardır.
> 3. Piyasalar **sürekli arbitraj fırsatına izin vermeyecek** kadar iyi çalışır (arbitraj imkânı olmama koşulu).

## 2. Arbitraj ve tek fiyat kanunu
- AFT bağlamında **arbitraj:** **net yatırım yapmadan** (net maliyet sıfır) **risksiz kazanç** elde etme imkânı. Örnek: aynı hisse iki borsada farklı fiyattaysa ucuz olandan alıp pahalı olanda satmak.
- **Tek Fiyat Kanunu:** aynı/benzer nitelikli iki varlık aynı fiyattan işlem görür. İhlal edilirse arbitrajcıların alımları ucuz piyasada fiyatı yükseltir, satışları pahalı piyasada fiyatı düşürür; fark kapanır.

| | Risk–getiri argümanı (**FVFM**) | Arbitraj argümanı (**AFT**) |
|---|---|---|
| Denge bozulunca | **Çok sayıda** yatırımcı, riskten kaçınma derecesine göre **sınırlı** ayarlama yapar | **Az sayıda** yatırımcı **alabildiği kadar büyük** pozisyon alır |
| Dengeye dönüş | Küçük ayarlamaların toplamıyla | Yüksek hacimli işlemlerle, **daha hızlı** |

## 3. İyi çeşitlendirilmiş portföyler
Tek faktörlü piyasada N hisselik portföy için: rP = E(rP) + βP F + εP; βP = Σ wᵢβᵢ; E(rP) = Σ wᵢE(rᵢ); εP = Σ wᵢεᵢ.

> [!ezber] **σP² = βP² σF² + σ²(εP)**, burada **σ²(εP) = Σ wᵢ² σ²(εᵢ)** (εᵢ'ler kendi aralarında korelasyonsuz olmalı).
> Eşit ağırlıkta (wᵢ = 1/N): **σ²(εP) = σ̄²(εᵢ) / N**: N arttıkça **sıfıra** yaklaşır (eşit ağırlıklı olmayan portföylerde de wᵢ küçüldükçe aynı sonuç).
> **İyi çeşitlendirilmiş portföy:** sistematik olmayan riskin **ihmal edilebilir** düzeye indiği sayıda menkul kıymet içeren portföy. Onun için **rP = E(rP) + βP F**.

> [!bilgi] Ortalama kalıntı varyansı 0,09 (σ = %30) olan 25 hisselik eşit ağırlıklı portföyde σ²(εP) = 0,09 / 25 = 0,0036, yani σ(εP) = **%6**.

## 4. AFT örnekleri
> [!bilgi] **Örnek 5.4:** r_f = %8; iyi çeşitlendirilmiş A'nın getirisi %10, faktör duyarlılığı 0,8 → 0,10 = 0,08 + 0,8 × F → **faktör primi = 0,025**. B (β = 1,2) için 0,08 + 1,2 × 0,025 = **%11**: B'nin getirisi AFT ile uyumlu.

> [!bilgi] **Örnek 5.5 (arbitraj):** P1 %14 (β 0,6), P2 %12 (β 1,0) iyi çeşitlendirilmiş; P3 %10 (β 0,8).
> İki denklemden: 0,02 = −0,4F → **F = −%5**, **r_f = %17**. P3 olması gereken: 0,17 + 0,8 × (−0,05) = **%13**.
> P3 gerekenden **düşük** getiri sağlıyor → **fiyatı yüksek (aşırı değerli)** → **P3'te kısa**, P1 ve P2'de uzun pozisyon.
> Faktör duyarlılığını sıfırlamak için: 0,6 × 1 + 1,0 × 1 − 0,8 × 2 = 0 → P1 ve P2'de birer birim uzun, P3'te iki birim kısa. 100.000 TL'lik sermayede: P1 +25.000, P2 +25.000, P3 −50.000 TL.
> Kazanç: 3.500 + 3.000 − 5.000 = **1.500 TL** risksiz.
> Bu örnekte faktör primi negatiftir; AFT'de **negatif duyarlılık** da mümkündür (ör. "petrol fiyatı" faktörüne karşı bir havayolu hissesi: petrol artınca maliyet artar, getiri düşer).

> [!bilgi] **Örnek 5.6:** Portföy riski %10 → varyans 0,01. Faktörlerin sistematik bileşenleri 0,0035 / 0,0044 / 0,0018 → toplam riske katkılar **%35 / %44 / %18**; sistematik olmayan **%3**. Performansın %97'si faktörlerle açıklanır.

> [!bilgi] **Örnek 5.7:** β = 0,9, σF = %15, σP = %21. Sistematik pay = (0,9 × 0,15)² / 0,21² ≈ **0,41 (R² = %41)**. Kalıntı varyans = 0,0441 − 0,018225 → σ(εP) ≈ **%16** (önce varyanslar çıkarılır, sonra karekök alınır).

## 5. Beta ve beklenen getiri
- Şirkete özgü risk çeşitlendirilebildiği için dengede **yalnızca faktör riski için prim** talep edilir.
- İyi çeşitlendirilmiş P portföyünün (β = 1,2) tüm getiri noktaları **doğru üzerindedir**; doğrunun dikey ekseni kestiği nokta (F = 0) beklenen getiridir. Tek hisse S (β = 1,2, E = %12) ise **doğrunun etrafına dağılır**, çünkü sistematik olmayan riske maruzdur.
- **Arbitraj fırsatı 1:** Faktör betası 1,2 olan P'nin yanında, aynı betalı ama beklenen getirisi %10 olan Z portföyü varsa, Z satılıp P alınır: betalar birbirini götürür, **1 TL başına 2 kuruş** risksiz kazanç. Sonuç: **faktör betası eşit iyi çeşitlendirilmiş portföylerin beklenen getirileri eşit olmalıdır.**
- **Arbitraj fırsatı 2:** r_f = %6; B (β 0,5) beklenen getiri %7. A (β 1, %11) ile risksiz varlıktan eşit ağırlıklı C kurulursa β_C = 0,5 ve E(r_C) = **%8,5** olur. Aynı betada farklı getiri → arbitraj.

> [!ezber] Arbitraj olmaması için iyi çeşitlendirilmiş portföylerin **risk primleri faktör betalarıyla orantılı** olmalı; beklenen getiriler **risksiz faizden geçen doğru** üzerinde yer almalıdır.

## 6. Pazar portföyü ve tek faktör modeli
- Beta FVFM'de **pazar portföyüne**, AFT tek faktör modelinde **faktöre** duyarlılıktır. İyi çeşitlendirilmiş pazar portföyü tek faktörle **tam pozitif korelasyonludur**; faktör olarak alınırsa betası **1** olur ve **E(rᵢ) = r_f + βᵢ[E(r_M) − r_f]** (FVFM benzeri MKPD) elde edilir.
- Bu ilişki üç varsayıma dayanır: faktör modeli, yeterli sayıda menkul kıymet, arbitraj fırsatı olmaması (teoriye adını veren koşul).

> [!ezber] **AFT'nin FVFM'ye göre esnekliği**
> - MKPD'deki **referans (benchmark) portföyün pazar portföyü olması gerekmez**: MKPD üzerindeki herhangi bir iyi çeşitlendirilmiş portföy (ör. sistematik faktörle en yüksek korelasyonlu olan) referans olabilir.
> - FVFM'deki **pazar portföyünün gözlemlenememesi** sorunu AFT'de yoktur.
> - AFT, **endeks modellerinin** kullanımına teorik zemin sağlar: endeks pazar portföyünü tam temsil etmese bile, iyi çeşitlendirilmiş olduğu sürece MKPD geçerlidir.
`,
  sorular: [
    {
      s: "Aşağıdakilerden hangisi Ross'un AFT'sinin dayandığı **üç önermeden biri değildir**?",
      c: ["Menkul kıymet getirileri bir faktör modeliyle ifade edilebilir", "Şirkete özgü riski çeşitlendirmeye yetecek sayıda menkul kıymet vardır", "Piyasalar sürekli arbitraj fırsatına izin vermeyecek kadar iyi işler", "Arbitraj imkânı olmama koşulu dengeyi belirler", "Tüm yatırımcılar ortalama-varyans etkin portföy tutar"],
      d: 4,
      a: "AFT'nin üç önermesi: (1) getiriler bir **faktör modeli** ile ifade edilebilir, (2) çeşitlendirmeye yetecek **sayıda menkul kıymet** vardır, (3) piyasalar **sürekli arbitraja izin vermez**. Ortalama-varyans etkinliği **FVFM'nin** dayandığı argümandır; AFT buna ihtiyaç duymaz.",
      k: "1009 resmi not s. 82"
    },
    {
      s: "Denge fiyat ilişkisi bozulduğunda **arbitraj argümanının** (AFT) risk–getiri argümanından (FVFM) farkı nedir?",
      c: ["Az sayıda yatırımcının büyük pozisyonları dengeyi daha hızlı kurar", "Çok sayıda yatırımcı riskten kaçınma derecesine göre küçük ayarlama yapar", "Denge ancak pazar portföyü yeniden tanımlanınca sağlanır", "Yatırımcılar yalnızca risksiz varlığa yönelerek dengeyi kurar", "Dengeye dönüş için yeni menkul kıymet ihracı gerekir"],
      d: 0,
      a: "Arbitraj sıfır net yatırımla risksiz kazanç sağladığı için yatırımcılar **alabildikleri kadar büyük pozisyon** alır; **az sayıda yatırımcının** işlemleri yeterlidir ve denge **daha hızlı** kurulur. Çok sayıda yatırımcının sınırlı ayarlamaları ise FVFM'nin risk–getiri argümanıdır.",
      k: "1009 resmi not s. 83"
    },
    {
      s: "Tek faktörlü bir piyasada **25 hisseden** oluşan eşit ağırlıklı bir portföy kuruluyor. Hisselerin şirkete özgü varyanslarının ortalaması **0,09**'dur (kalıntılar korelasyonsuz). Portföyün sistematik olmayan riski (standart sapma) kaçtır?",
      c: ["%6,0", "%1,2", "%0,36", "%3,6", "%30,0"],
      d: 0,
      a: "Eşit ağırlıkta σ²(εP) = σ̄²(εᵢ) / N = 0,09 / 25 = 0,0036 → σ(εP) = √0,0036 = **%6**. Standart sapmayı N'ye bölmek (0,30/25) %1,2; varyansı yüzde gibi okumak %0,36 verir.",
      k: "1009 resmi not s. 83"
    },
    {
      s: "Notlara göre AFT'nin FVFM'ye göre **daha esnek** bir model sayılmasının nedeni hangisidir?",
      c: ["Tekil menkul kıymetlerin her biri için ilişkinin kesin olarak geçerli olması", "Risksiz faiz oranına ihtiyaç duymaması", "Şirkete özgü riske de risk primi ödemesi", "Faktör betalarının her zaman pozitif olması", "Referans portföyün pazar portföyü olmasını gerektirmemesi"],
      d: 4,
      a: "AFT'de MKPD'deki referans portföy **pazar portföyü olmak zorunda değildir**; MKPD üzerindeki herhangi bir iyi çeşitlendirilmiş portföy kullanılabilir. Pazar portföyünün gözlemlenememesi sorunu olmadığı için AFT daha esnektir ve endeks modellerine teorik zemin sağlar.",
      k: "1009 resmi not s. 89-90"
    },
    {
      s: "Risksiz faiz **%6**'dır. İyi çeşitlendirilmiş A portföyünün beklenen getirisi **%12**, faktör betası **0,8**'dir. Arbitraj olmaması için faktör betası **1,2** olan iyi çeşitlendirilmiş B portföyünün beklenen getirisi kaç olmalıdır?",
      c: ["%18,0", "%14,4", "%9,0", "%13,5", "%15,0"],
      d: 4,
      a: "Faktör primi: 0,12 = 0,06 + 0,8 × F → F = %7,5. B: 6 + 1,2 × 7,5 = **%15**. Getiriyi doğrudan betayla ölçeklemek (12 × 1,2) %14,4; r_f'yi eklemeyi unutmak %9 verir.",
      k: "1009 resmi not s. 84"
    },
    {
      s: "İyi çeşitlendirilmiş portföyler: P1 (getiri %12, β 0,5), P2 (getiri %16, β 1,5). Faktör betası **1,0** olan iyi çeşitlendirilmiş P3'ün getirisi **%15**'tir. Arbitrajcı ne yapmalıdır?",
      c: ["P3'te uzun, P1 ve P2'de eşit tutarda kısa pozisyon", "P3'te kısa, P1 ve P2'de eşit tutarda uzun pozisyon", "Yalnızca P2'de uzun pozisyon; fırsat yoktur", "P1'de uzun, P2'de kısa pozisyon; P3'e dokunulmaz", "Hiçbir işlem gerekmez; P3 doğru fiyatlanmıştır"],
      d: 0,
      a: "0,04 = 1,0 × F → F = %4, r_f = 12 − 0,5 × 4 = %10. P3 olması gereken: 10 + 1,0 × 4 = %14. P3 **%15** ile fazla getiri sağlıyor → **ucuz (düşük değerli)** → P3 **alınır**, P1 ve P2 eşit tutarda **açığa satılır** (0,5 × 1 + 1,5 × 1 − 1,0 × 2 = 0 ile beta nötr).",
      k: "1009 resmi not s. 84-85"
    },
    {
      s: "Önceki sorudaki fırsatta 100.000 TL'lik sermayeyle P1 ve P2'de **25.000'er TL kısa**, P3'te **50.000 TL uzun** pozisyon alınıyor. Risksiz arbitraj kazancı kaç TL'dir?",
      c: ["1.000 TL", "7.500 TL", "1.500 TL", "250 TL", "500 TL"],
      d: 4,
      a: "Kazanç = 50.000 × 0,15 − 25.000 × 0,12 − 25.000 × 0,16 = 7.500 − 3.000 − 4.000 = **500 TL**. Pozisyonlar net sıfır yatırım ve sıfır faktör betası taşır; 7.500 TL yalnızca uzun bacağın getirisidir.",
      k: "1009 resmi not s. 85"
    },
    {
      s: "Tek faktörlü bir portföyün faktör duyarlılığı **1,2**, faktörün standart sapması **%15**, portföyün toplam riski **%30**'dur. Portföyün sistematik olmayan riski (standart sapma) kaçtır?",
      c: ["%24", "%12", "%18", "%36", "%5,76"],
      d: 0,
      a: "Sistematik varyans = (1,2 × 0,15)² = 0,0324; toplam varyans = 0,09. Kalıntı varyans = 0,09 − 0,0324 = 0,0576 → σ(εP) = **%24**. Standart sapmaları doğrudan çıkarmak (30 − 18) %12 verir; önce varyanslar çıkarılmalıdır.",
      k: "1009 resmi not s. 86"
    }
  ]
});
