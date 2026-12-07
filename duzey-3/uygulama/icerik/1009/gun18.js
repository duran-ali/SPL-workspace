SPL.gun("1009", 18, {
  okuma: `
## Bugünün haritası
AFT'nin **tekil menkul kıymetlere** uygulanması, **faktörlerin seçimi** ve uygulamadaki çok faktörlü modeller: **Chen–Roll–Ross**, **Fama–French üç faktör**, **Carhart dört faktör** ve diğer stil faktörleri. Bölüm, **AFT ile FVFM'nin karşılaştırmasıyla** kapanır.

1. Tekil menkul kıymetler ve AFT
2. Faktör seçiminin iki ilkesi
3. Chen–Roll–Ross modeli
4. Fama–French üç faktör modeli ve tartışmalar
5. Modelin genişletilmesi: Carhart, Ang'ın kriterleri, diğer faktörler
6. AFT ve FVFM

---

## 1. Tekil menkul kıymetler ve AFT
- Beklenen getiri–beta ilişkisi **iyi çeşitlendirilmiş her portföy** için geçerliyse, **neredeyse tüm** tekil menkul kıymetler için de geçerli olacağı söylenebilir; ancak bunu formel ve tam ispat etmek **güçtür**.
- İyi çeşitlendirilmiş portföy, tüm menkul kıymetlerden **küçük oranlarda** içerir. Bu yüzden **tek bir** menkul kıymetin ilişkiyi ihlal etmesi portföy üzerinde ihmal edilebilir etki yapar ve **arbitraj fırsatı yaratmaz**. **Çok sayıda** varlık ihlal ederse portföyler için de ilişki bozulur ve arbitraj fırsatı doğar.

> [!ezber] Tek faktörlü piyasada arbitraj olmaması, beklenen getiri–beta ilişkisinin **bütün iyi çeşitlendirilmiş portföyler** ve **neredeyse tüm tekil menkul kıymetler** için geçerli olmasını gerektirir.

## 2. Faktör seçimi
AFT, hangi faktörlerin ve risk primlerinin kullanılacağı konusunda **yol göstermez**. İki genel ilke:
1. Getirileri yüksek derecede açıklayan, **mümkün olduğunca az sayıda** sistematik faktörle yetinmek.
2. Yatırımcıların **özellikle ilgilendiği** ve maruz kalmak için **makul risk primi talep ettiği** faktörleri seçmek.

## 3. Chen–Roll–Ross modeli
Çok faktörlü fiyatlamanın en bilinen ve ilk örneklerinden; ekonominin genel durumunu yansıttığı düşünülen **beş makro faktör**:

| Kısaltma | Faktör |
|---|---|
| **IP** | Sanayi üretimindeki yüzde değişim |
| **EI** | **Beklenen** enflasyondaki değişim |
| **UI** | **Beklenmeyen** enflasyon değişimi |
| **CG** | Uzun vadeli **şirket** tahvili getirisi − uzun vadeli **devlet** tahvili getirisi |
| **GB** | Uzun vadeli **devlet tahvili** getirisi − **hazine bonosu** getirisi |

- rᵢₜ = αᵢ + βᵢ_IP IPₜ + βᵢ_EI EIₜ + βᵢ_UI UIₜ + βᵢ_CG CGₜ + βᵢ_GB GBₜ + eᵢₜ: **çok boyutlu menkul kıymet karakteristik doğrusu (MKKD)**. Faktör betaları **çoklu regresyonla** tahmin edilir; hata terimlerinin varyansı şirkete özgü riskin tahminidir.

## 4. Fama–French üç faktör modeli
Makro faktörler yerine **şirket karakteristiklerini** sistematik risk duyarlılığının temsilcisi olarak kullanır; Ross'un AFT'sinin **ampirik temelli bir uygulamasıdır** ve uygulamada en çok tercih edilen modellerdendir. Gözlem: **küçük** şirketler büyüklerden, **yüksek defter/pazar değerli değer hisseleri** büyüme hisselerinden ortalamada daha çok kazandırmıştır.

> [!ezber] **rᵢₜ − r_f = αᵢ + βᵢ_M (r_Mₜ − r_f) + βᵢ_SMB SMBₜ + βᵢ_HML HMLₜ + εᵢₜ**
> **SMB** (small minus big): küçük ölçekli şirket portföyü getirisi − büyük ölçekli şirket portföyü getirisi → **büyüklük etkisi**.
> **HML** (high minus low): defter/pazar değeri **yüksek** portföy getirisi − defter/pazar değeri **düşük** portföy getirisi → **değer etkisi**.
> Pazar endeksi FVFM'deki rolü oynar.

- SMB ve HML, gerçekleşen getirilerin **FVFM'nin öngördüğünden sapmalarını** açıkladığı için seçildi; seçim **tümüyle geçmiş gözlemlere** dayanır. Fama–French'e göre yüksek defter/pazar değerli şirketlerin **finansal sıkıntı** olasılığı daha yüksektir; küçük şirketler konjonktüre daha duyarlıdır.

> [!bilgi] **Sıfır net yatırım mantığı:** Hisseler büyüklük ya da defter/pazar değerine göre sıralanır; bir grupta uzun, diğerinde kısa pozisyon alınır. Böylece SMB ve HML **başlangıçta sermaye gerektirmeyen** faktör portföyleridir ve AFT'nin yapısıyla uyumludur. Notlara göre küçük şirket primi ve **değer primi** yanlış fiyatlama değil, üstlenilen riskin (kırılgan nakit akışı, finansal sıkıntı) **rasyonel tazminatıdır**.

- **Temel sorun:** temsilî faktörlerin önemli bir sistematik riske karşı tam koruma sağlayıp sağlamadığı net belirlenemez. Geçmiş getirileri açıklayacak değişken arayışına **veri madenciliği (data mining / data snooping)** denir; şans eseri de olsa geçmişte fiyat kalıpları bulunabilir.
- Süren tartışmalar: SMB ve HML primleri **riskin ödülü mü, yanlış fiyatlamanın sonucu mu?** Üç faktör modeli bir **AFT modeli mi**, yoksa **ICAPM**'in (çok endeksli dönemlerarası FVFM) bir versiyonu mu?

> [!bilgi] **Örnek 5.8:** β_M 0,90 (prim %3), β_SMB 1,20 (%8), β_HML −0,70 (%5); r_f = %12, α = %1.
> r = 0,01 + 0,12 + 0,027 + 0,096 − 0,035 = **%22**; artık getiri %10.
> Katkılar: pazar %27, SMB %96, HML **−%35**, alfa %10.
> Yorum: pozitif SMB → **küçük şirket** yönelimi; negatif HML → **büyüme** (düşük defter/pazar değeri) yönelimi. HML grubu performansa **en az** katkı yapmıştır.

## 5. Modelin genişletilmesi
> [!ezber] **Carhart (1997) dört faktör modeli:** Fama–French'e **momentum** faktörü ekler.
> **WML** (winners minus losers): **12 aylık** fiyat performansına göre en iyi hisselerin getirisi − en kötü hisselerin getirisi.
> Momentum bir **piyasa anomalisi** sayılır; **davranışsal yanılsamadan (behavioral bias)** doğan risk faktörü olarak yer alır.

> [!ezber] **Ang (2014):** bir faktörün gerçekten risk faktörü olması için **dört kriterin tamamı**:
> 1. Akademik araştırmalarda **güçlü destek ve ekonomik gerekçe**
> 2. **Kalıcı** olarak önemli düzeyde risk primi
> 3. Hem **normal** hem **kriz** dönemlerinde performans geçmişi
> 4. **Aktif piyasası olan likit** varlıklar üzerinde uygulanabilirlik

| Faktör | Tanım (getiri farkı) |
|---|---|
| **Yield** | Yüksek kâr payı getirili − düşük kâr payı getirili hisseler |
| **Volatility** | **Düşük** oynaklıklı − **yüksek** oynaklıklı hisseler |
| **Quality** | Kârlılığı/verimliliği yüksek − düşük hisseler |

Genel gösterim: rᵢₜ − r_f = αᵢ + βᵢ₁r₁ + βᵢ₂r₂ + … + εᵢₜ.

> [!bilgi] **Örnek 5.9:** r_f %10; betalar ve primler: pazar 1,20 / %5, SMB 0,40 / %3, HML 0,25 / %2, WML 0,60 / %4, volatilite −0,30 / %1.
> E(R) = 10 + 6 + 1,2 + 0,5 + 2,4 − 0,3 = **%19,8**; gerçekleşen %23 → **α = %3,2**.
> WML katkısı 2,4 / 9,8 ≈ **%24,5** (açıklanan risk priminin).
> Volatilite betası negatif (faktör "düşük eksi yüksek" tanımlı) → **yüksek oynaklıklı** hisselere yönelim; volatilite faktörü %1 kazandırırsa portföy getirisi %0,3 azalır.

## 6. AFT ve FVFM
- AFT de sermaye bütçelemesi, menkul kıymet değerlemesi ve performans değerlendirmesinde kullanılabilir; **sistematik (faktör) risk** ile prim talep edilmeyen **çeşitlendirilebilir risk** arasında ayrım yapar.
- AFT'nin güçlü yanları: arbitraj olmaması varsayımı **ikna edicidir**; ihlal, çok az yatırımcı fark etse bile dengeye dönüş yönünde **yoğun baskı** yaratır; ilişkiyi iyi çeşitlendirilmiş portföylerle açıklar.
- FVFM ise gözlemlenemeyen **hipotetik pazar portföyüne** ve ortalama-varyans etkinliğine dayanır; ihlalde **çok sayıda** yatırımcının ayarlamasıyla denge kurulur.

> [!dikkat] Yine de AFT'nin FVFM'yi **tam anlamıyla domine ettiği söylenemez**: FVFM'nin beklenen getiri–beta ilişkisi **tekil menkul kıymetler için de** geçerlidir; AFT'ninki iyi çeşitlendirilmiş portföyler için geçerli olsa da **her tekil menkul kıymet için** (az sayıda da olsa) geçerli olduğu söylenemez.
`,
  sorular: [
    {
      s: "Notlara göre beklenen getiri–beta ilişkisini **yalnızca tek bir** menkul kıymetin ihlal etmesi neden arbitraj fırsatı yaratmaz?",
      c: ["Tekil menkul kıymetlerin faktör betası tanım gereği her zaman sıfırdır", "AFT tekil menkul kıymetlere hiçbir koşulda uygulanamayan bir modeldir", "Açığa satış kısıtları nedeniyle tek varlıkta arbitraj kurulamaz", "Tekil menkul kıymetlerin risksiz faizi portföylerinkinden farklıdır", "Portföydeki payı küçük olduğundan etkisi ihmal edilebilir"],
      d: 4,
      a: "İyi çeşitlendirilmiş bir portföy tüm menkul kıymetlerden **küçük oranlarda** içerir; tek bir ihlalin portföy üzerindeki etkisi **ihmal edilebilir** olur. **Çok sayıda** varlık ihlal ederse portföyler için de ilişki bozulur ve arbitraj fırsatı doğar.",
      k: "1009 resmi not s. 90"
    },
    {
      s: "Chen–Roll–Ross modelindeki **GB** faktörü neyi ölçer?",
      c: ["Uzun vadeli devlet tahvili ile hazine bonosu getirisi farkını", "Uzun vadeli şirket tahvili ile devlet tahvili getirisi farkını", "Sanayi üretimindeki yüzde değişimi", "Beklenmeyen enflasyon değişimini", "Büyük ve küçük şirketlerin getiri farkını"],
      d: 0,
      a: "**GB:** uzun vadeli devlet tahvili getirisi − hazine bonosu getirisi (vade primi). **CG** ise şirket tahvili − devlet tahvili farkıdır; IP sanayi üretimi, EI beklenen, UI beklenmeyen enflasyon değişimidir.",
      k: "1009 resmi not s. 91"
    },
    {
      s: "Fama–French modelinde r_f = **%10**, α = 0; pazar betası **1,1** (pazar risk primi %5), SMB betası **0,5** (SMB primi %4), HML betası **−0,2** (HML primi %3). Portföyün beklenen getirisi kaçtır?",
      c: ["%18,1", "%17,5", "%6,9", "%14,9", "%16,9"],
      d: 4,
      a: "r = 10 + 1,1 × 5 + 0,5 × 4 + (−0,2) × 3 = 10 + 5,5 + 2,0 − 0,6 = **%16,9**. HML'nin eksi işaretini yok saymak %18,1; HML'yi atlamak %17,5; risksiz faizi eklememek %6,9 verir.",
      k: "1009 resmi not s. 91-93"
    },
    {
      s: "Fama–French modeline göre oluşturulmuş bir portföyün HML betası **negatif**, SMB betası **pozitiftir**. Bu portföy için hangi yorum yapılır?",
      c: ["Büyük ölçekli değer hisselerine yönelmiştir", "Pazar riskine karşı tamamen korunmuştur", "Küçük ölçekli büyüme hisselerine yönelmiştir", "Yüksek kâr payı getirili hisselere yönelmiştir", "Geçen yılın kazananlarına yönelmiştir"],
      d: 2,
      a: "Pozitif SMB **küçük ölçekli** (small cap) şirketlere, negatif HML ise defter/pazar değeri **düşük** yani **büyüme** odaklı şirketlere yönelimi gösterir (Örnek 5.8'deki yorum).",
      k: "1009 resmi not s. 93"
    },
    {
      s: "Carhart (1997) dört faktör modelinin Fama–French modeline eklediği **WML** faktörü için hangisi doğrudur?",
      c: ["Defter/pazar değeri yüksek ve düşük olan hisselerin getiri farkıdır", "Düşük ve yüksek oynaklıklı hisselerin getiri farkıdır", "Kârlılığı yüksek ve düşük hisselerin getiri farkıdır", "Kâr payı getirisi yüksek ve düşük hisselerin getiri farkıdır", "12 aylık performansta kazananlar ile kaybedenlerin farkıdır"],
      d: 4,
      a: "**WML (winners minus losers)** momentum faktörüdür: **12 aylık** fiyat performansına göre en iyi ve en kötü hisselerin getiri farkı. Momentum bir piyasa anomalisi sayılır ve **davranışsal yanılsamadan** doğan risk faktörü olarak modelde yer alır. Diğer şıklar HML, Volatility, Quality ve Yield'dir.",
      k: "1009 resmi not s. 94"
    },
    {
      s: "Ang (2014)'e göre bir faktörün gerçek bir risk faktörü sayılması için sağlaması gereken kriterlerden **biri değildir**?",
      c: ["Getirilerin pazar portföyüyle korelasyonunun sıfır olması", "Akademik araştırmalarda güçlü desteğe ve ekonomik gerekçeye sahip olması", "Kalıcı olarak önemli düzeyde risk primi sağlaması", "Hem normal hem kriz koşullarında performans geçmişi olması", "Aktif piyasası olan likit varlıklarda uygulanabilmesi"],
      d: 0,
      a: "Ang (2014)'ün dört kriteri: **güçlü akademik destek ve ekonomik gerekçe**, **kalıcı risk primi**, **normal ve kriz dönemlerinde performans geçmişi**, **likit varlıklarda uygulanabilirlik**. Pazar portföyüyle sıfır korelasyon bu kriterler arasında değildir.",
      k: "1009 resmi not s. 94"
    },
    {
      s: "Dört faktörlü bir modelde r_f = **%8**; betalar ve primler: pazar **1,0 / %6**, SMB **0,5 / %3**, HML **0,3 / %2**, WML **0,5 / %4**. Portföyün gerçekleşen getirisi **%22** ise alfası kaçtır?",
      c: ["%3,9", "%14,0", "%10,1", "%5,9", "%5,4"],
      d: 0,
      a: "Beklenen getiri = 8 + 6 + 1,5 + 0,6 + 2,0 = %18,1. α = 22 − 18,1 = **%3,9**. Risksiz faizi düşüp durmak (22 − 8) %14; WML'yi unutmak %5,9; SMB'yi unutmak %5,4 verir; %10,1 ise açıklanan risk primlerinin toplamıdır.",
      k: "1009 resmi not s. 94-95"
    },
    {
      s: "Notlara göre AFT'nin FVFM'yi **tam anlamıyla domine ettiğini** söylemek neden güçtür?",
      c: ["AFT'nin arbitraj varsayımı ikna edici değildir", "AFT gözlemlenemeyen bir pazar portföyüne dayanır", "AFT sistematik riski çeşitlendirilebilir riskten hiç ayırmaz", "AFT'nin ilişkisi her tekil kıymette geçerli olmayabilir", "AFT performans değerlendirmesinde kullanılamaz"],
      d: 3,
      a: "FVFM'nin beklenen getiri–beta ilişkisi **tekil menkul kıymetler için de** geçerlidir; AFT'ninki iyi çeşitlendirilmiş portföyler için geçerli olsa da **her tekil menkul kıymet için** (az sayıda da olsa) geçerli olduğu söylenemez. Gözlemlenemeyen pazar portföyü FVFM'nin sorunudur.",
      k: "1009 resmi not s. 96"
    }
  ]
});
