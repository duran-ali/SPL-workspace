SPL.gun("1009", 10, {
  okuma: `
## Bugünün haritası
Portföy teorisinin temeli: **fayda teorisi**. Yatırımcıların riske karşı üç tutumunu, en çok kullanılan **fayda fonksiyonunu (U = E(r) − ½Aσ²)** ve aynı faydayı sağlayan getiri-risk bileşimlerini gösteren **kayıtsızlık eğrilerini** öğreniyoruz.

1. Finansta karar problemi ve beklenen fayda
2. Fayda ve fayda fonksiyonunun unsurları
3. Riske karşı üç tutum
4. Fayda fonksiyonu ve riskten kaçınma katsayısı (A)
5. Kayıtsızlık eğrileri
6. Sayısal örnek

---

## 1. Finansta karar problemi
- İktisat bir birey tipini veri alıp **fiyat oluşumunu** inceler; finansta ise menkul kıymet fiyatları **veri alınır** ve yatırımcıların fayda, beklenen getiri veya ortakların değeri gibi objektif fonksiyonlarını **en yükseğe çıkaracak en iyi kararı** nasıl alacakları incelenir.
- Getiri (servet artışı) yalnız sonuçların kesin bilindiği ideal ortamda basitçe ölçülür. Gerçekte bireyler istenmeyen olaylarla karşılaşabilir; bu yüzden **"beklenen fayda" risk ve riske karşı bireysel tutumlardan bağımsız incelenemez**. Modeller beklenen getiri ve riski **birlikte** içermelidir.
- Bu bölümün konusu, getiri ve riski birlikte inceleyen **ilk model** ve portföy teorisinin temel taşı olan **Ortalama-Varyans Modeli** ile teoriye en önemli katkı sayılan **Ayrım Teoremi**'dir.

## 2. Fayda
**Fayda:** bir nesneye sahip olmanın kişide yarattığı **tatmin düzeyi**. Rasyonel bireyler tatminlerini en yükseğe çıkarmak ister. Fayda **görecelidir** ve servete bağlıdır: aynı getiri fakir birine zengin birinden genellikle daha fazla fayda sağlar; **servetteki artıştan doğan fayda, mevcut varlıklarla ters orantılıdır**.

> [!ezber] **Fayda fonksiyonunun üç temel unsuru:**
> 1. Her bireyin fayda fonksiyonu **farklıdır**.
> 2. Fayda fonksiyonu **her zaman pozitiftir**.
> 3. Fayda fonksiyonu **azalarak artar** (azalan marjinal fayda ilkesi).

## 3. Riske karşı tutumlar
**Tüm akılcı bireyler riskten kaçınan bir yapıdadır** ama kaçınma dereceleri farklıdır.

| Tutum | Servetteki bir birimlik artışın faydası |
|---|---|
| **Riske kayıtsız** | Bir önceki birimin faydasıyla **aynı**; risk önemli değil |
| **Riskten hoşlanan** | Bir birimlik azalışın yarattığı **fayda kaybından yüksek** |
| **Riskten kaçınan** | Bir birimlik azalışın yarattığı **fayda kaybından az**; riske duyarlı |

> [!bilgi] **Örnek 3.1 (yazı-tura):** %50 olasılıkla 100 TL, %50 olasılıkla 0 TL kazandıran oyun ya da garanti 50 TL. Oyunun beklenen değeri 0,5 × 100 + 0,5 × 0 = **50 TL**.
> - **Riskten hoşlanan** oyunu **oynar**.
> - **Riske kayıtsız** iki seçenek arasında **kayıtsız** kalır.
> - **Riskten kaçınan** oynamaz, **garanti 50 TL**'yi alır.

## 4. Fayda fonksiyonu
Fayda teorisi, yatırımcı tercihlerini **rakamsal** ifade ederek portföyleri sıralamaya yardım eder.

> [!ezber] **U = E(r) − ½ × A × σ²**
> A: **riskten kaçınma katsayısı**. **Riskten kaçınan: A > 0** (risk artışı faydayı azaltır; yüksek A, bir birim ek risk için daha büyük getiri telafisi ister). **Riske kayıtsız: A = 0.** **Riski seven: A < 0** (ek risk faydayı artırır).

> [!bilgi] **Örnek 3.2:** A = 5 olan yatırımcı. Hisse fonu E = %25, σ = %40: U = 0,25 − ½ × 5 × 0,16 = **−0,15**. Para piyasası fonu E = %15, σ = %10: U = 0,15 − ½ × 5 × 0,01 = **0,125**. Yatırımcı, beklenen getirisi 10 puan düşük olmasına rağmen **para piyasası fonunu** seçer.

## 5. Kayıtsızlık eğrileri
Yatırımcı iki parametreye bakar: beklenen değer ve standart sapma. U = f(E_w, σ_w) yerine beklenen servet getiriyle ilgili olduğu için **U = f(E(r), σ)** yazılabilir. **Aynı faydayı sağlayan** getiri-risk bileşimleri grafiğe aktarılınca **kayıtsızlık eğrisi** elde edilir.

> [!ezber] - Bir eğri üzerindeki **tüm noktalar aynı faydayı** sağlar (yüksek risk, yüksek getiriyle dengelenir).
> - Eğriler **kuzeybatıya** gidildikçe (daha yüksek getiri, daha düşük risk) **daha yüksek fayda** gösterir.
> - Eğriler birbirine **paraleldir, kesişmez**.
> - Eğim, bir birim ek risk için istenen **getiri artışını** gösterir: **eğimi yüksek** eğri **riske daha duyarlı**, eğimi düşük eğri riske daha az duyarlı yatırımcıyı anlatır.
> - **Riske kayıtsız** yatırımcının eğrileri **risk eksenine paralel**, **riskten hoşlananınki negatif eğimlidir**.

## 6. Sayısal örnek (Örnek 3.3)
U = E(R) − 0,5Aσ²

| Yatırım | E(R) | σ | U (A = 2) | U (A = 4) |
|---|---|---|---|---|
| 1 | 0,10 | %25 | 0,0375 | −0,025 |
| 2 | 0,16 | %30 | 0,070 | **−0,02** |
| 3 | 0,21 | %35 | 0,0875 | −0,035 |
| 4 | 0,25 | %40 | **0,09** | −0,07 |

- **A = 2** → **Yatırım 4**; **A = 4** → **Yatırım 2** (en yüksek fayda).
- **Riske kayıtsız** yalnız getiriye bakar → beklenen getirisi en yüksek **Yatırım 4**.
- **Riskten hoşlanan** (A negatif) hem getirisi hem riski en yüksek **Yatırım 4**'ü seçer.
`,
  sorular: [
    {
      s: "Aşağıdakilerden hangisi notlarda sayılan **fayda fonksiyonunun temel unsurlarından** biri **değildir**?",
      c: ["Her bireyin fayda fonksiyonu farklıdır", "Fayda fonksiyonu her zaman pozitiftir", "Fayda fonksiyonu azalarak artar", "Fayda fonksiyonu servetten bağımsızdır", "Azalan marjinal fayda ilkesi geçerlidir"],
      d: 3,
      a: "Fayda fonksiyonunun üç unsuru: her bireyin fonksiyonu **farklıdır**, fonksiyon **her zaman pozitiftir** ve **azalarak artar** (azalan marjinal fayda). Fayda servetten bağımsız değildir; servetteki artıştan doğan fayda mevcut servetle ters orantılıdır.",
      k: "1009 resmi not s. 38"
    },
    {
      s: "%50 olasılıkla 100 TL, %50 olasılıkla 0 TL kazandıran bir oyun ile garanti 50 TL arasında seçim yapan **riskten kaçınan** bir birey ne yapar?",
      c: ["Oyunu oynar", "İki seçenek arasında kayıtsız kalır", "Garanti 50 TL'yi alır", "Oyunu iki kez oynamayı ister", "Oyunun beklenen değerini 100 TL kabul eder"],
      d: 2,
      a: "Riskten kaçınan birey için kaybedilecek paranın yaratacağı zarar, kazanılacak paranın faydasından büyüktür; bu yüzden oyunu oynamaz, **garanti 50 TL'yi** alır. Riskten hoşlanan oyunu oynar; riske kayıtsız ise kayıtsız kalır.",
      k: "1009 resmi not s. 39"
    },
    {
      s: "U = E(r) − ½Aσ² fayda fonksiyonunda **riske kayıtsız** bir yatırımcı için A katsayısı nasıldır?",
      c: ["Sıfırdır", "Pozitif ve büyüktür", "Negatiftir", "Bire eşittir", "Varyansa eşittir"],
      d: 0,
      a: "Riske kayıtsız yatırımcı için **A = 0**'dır; riskteki değişiklikler faydasını ve kararını etkilemez. Riskten kaçınan için A pozitif, riski seven için negatiftir.",
      k: "1009 resmi not s. 40"
    },
    {
      s: "Riskten kaçınma katsayısı **A = 3** olan bir yatırımcı için beklenen getirisi **%20**, standart sapması **%30** olan yatırımın faydası (U = E(r) − ½Aσ²) kaçtır?",
      c: ["0,155", "0,065", "−0,070", "0,110", "0,200"],
      d: 1,
      a: "U = 0,20 − ½ × 3 × 0,30² = 0,20 − 1,5 × 0,09 = 0,20 − 0,135 = **0,065**. Varyans (σ²) yerine σ kullanmak −0,25 gibi hatalı sonuçlar verir.",
      k: "1009 resmi not s. 40"
    },
    {
      s: "A = 3 olan bir yatırımcı X (E = %12, σ = %10) ile Y (E = %20, σ = %30) arasında seçim yapıyor. Hangisini seçer ve **riske kayıtsız** bir yatırımcı hangisini seçerdi?",
      c: ["Y; riske kayıtsız da Y", "Y; riske kayıtsız X", "İkisi eşit; riske kayıtsız Y", "X; riske kayıtsız da X", "X; riske kayıtsız Y"],
      d: 4,
      a: "U_X = 0,12 − 1,5 × 0,01 = 0,105; U_Y = 0,20 − 1,5 × 0,09 = 0,065 → yatırımcı **X**'i seçer. Riske kayıtsız yatırımcı (A = 0) yalnız getiriye bakar ve beklenen getirisi yüksek olan **Y**'yi seçer.",
      k: "1009 resmi not s. 40, 42"
    },
    {
      s: "Riskten kaçınan bir yatırımcının kayıtsızlık eğrileri için hangisi **doğrudur**?",
      c: ["Güneydoğuya gidildikçe fayda artar", "Kuzeybatıdaki eğriler daha yüksek fayda gösterir", "Farklı fayda düzeylerindeki eğriler kesişir", "Bir eğri üzerindeki noktaların faydaları farklıdır", "Eğriler risk eksenine paraleldir"],
      d: 1,
      a: "Kayıtsızlık eğrileri **kuzeybatıya** doğru (daha yüksek getiri, daha düşük risk) gidildikçe **daha yüksek fayda** gösterir; bir eğri üzerindeki tüm noktalar aynı faydayı sağlar ve eğriler kesişmez. Risk eksenine paralel eğriler riske kayıtsız yatırımcıya aittir.",
      k: "1009 resmi not s. 41"
    },
    {
      s: "Kayıtsızlık eğrisinin **eğimi daha yüksek** olan bir yatırımcı için ne söylenebilir?",
      c: ["Riske daha az duyarlıdır", "Riske kayıtsızdır", "Riskten hoşlanır", "Riske daha duyarlıdır", "Yalnızca riske bakar"],
      d: 3,
      a: "Kayıtsızlık eğrisi, bir birim daha fazla risk için istenen beklenen getiri artışını gösterir. **Eğimi yüksek** eğri **riske daha duyarlı**, eğimi düşük eğri riske daha az duyarlı yatırımcıyı ifade eder.",
      k: "1009 resmi not s. 41"
    },
    {
      s: "Notlardaki örnekte riskten kaçınma katsayısı **4** olan yatırımcı, dört yatırım arasında faydası **−0,02** olan Yatırım 2'yi seçmektedir. Bu seçimin gerekçesi hangisidir?",
      c: ["En düşük riskli yatırım olması", "En yüksek getirili yatırım olması", "Faydasının en yüksek olması", "Faydasının sıfıra eşit olması", "Sharpe oranının en yüksek olması"],
      d: 2,
      a: "Yatırımcılar **toplam faydalarını en yüksek kılan** yatırımı seçer. A = 4 için faydalar −0,025; −0,02; −0,035; −0,07'dir. Hepsi negatif olsa da en yüksek fayda (−0,02) Yatırım 2'ye aittir.",
      k: "1009 resmi not s. 42"
    }
  ]
});
