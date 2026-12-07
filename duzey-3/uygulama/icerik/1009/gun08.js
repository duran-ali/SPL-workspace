SPL.gun("1009", 8, {
  okuma: `
## Bugünün haritası
Portföyün riski, getirisinden farklı olarak ağırlıklı ortalamayla bulunamaz: varlıkların **birlikte hareketi** (kovaryans, korelasyon) hesaba girer. Bugün **kovaryansı**, **korelasyon katsayısını**, iki varlıklı portföyün **varyans ve standart sapmasını**, korelasyonun **sınırlarını** ve kriz dönemlerindeki **dinamik** davranışını öğreniyoruz.

1. Portföy riski neden ağırlıklı ortalama değildir?
2. Kovaryans ve korelasyon
3. İki varlıklı portföyün riski
4. Korelasyon katsayısının sınırları
5. Dinamik korelasyon ve kriz dönemleri
6. Çözümlü örnekler

---

## 1. Portföy riski
- Portföy **getirisi** ağırlıklı ortalamadır; ama portföy **riski** ağırlıklı ortalamayla bulunamaz. Varlıkların birbirleriyle ilişkileri portföy riskini **artırabilir veya azaltabilir**.
- Bu yüzden önce varlık çiftlerinin getirileri arasındaki **birlikte hareket**, yani **kovaryans** bulunur. Kovaryans, iki değişkenin zaman içindeki hareketliliğinin aynı andaki ilişkisinin ölçüsüdür.

> [!ezber] **σₚ² = Σᵢ Σⱼ wᵢ wⱼ Cov(Rᵢ, Rⱼ)**  σₚ = √σₚ²
> **Cov(Rᵢ, Rⱼ) = [1 / (N − 1)] × Σ (Rᵢ − R̄ᵢ)(Rⱼ − R̄ⱼ)**

## 2. Kovaryans ve korelasyon
- Kovaryansın yalnız **işareti** (pozitif/negatif ilişki) yorumlanabilir; büyüklüğünü açıklamak mümkün değildir.
- Bu yüzden daha anlamlı bir ölçüt olan **korelasyon katsayısı** kullanılır.

> [!ezber] **ρᵢⱼ = Cov(Rᵢ, Rⱼ) / (σᵢ × σⱼ)**  (−1 ile +1 arasında)

## 3. İki varlıklı portföyün riski
> [!ezber] **σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ Cov(R₁, R₂)**
> **σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ ρ₁₂ σ₁σ₂**
> Standart sapma, varyansın kareköküdür.

- Korelasyon ne kadar düşükse (negatife yaklaştıkça) üçüncü terim o kadar küçülür ve portföy riski azalır: **çeşitlendirme etkisi**.

## 4. Korelasyon katsayısının sınırları
| Sınırlama | Açıklama |
|---|---|
| **Doğrusal olmayan ilişkiler** | İlişki çok güçlü ama doğrusal değilse (Pearson) korelasyon **düşük veya sıfıra yakın** çıkabilir. Örnek: borç ile firma değeri arasındaki ilişki (optimal kaldıraca kadar artış, sonra azalış). **Korelasyon yalnız doğrusal ilişkiyi ölçer.** |
| **Uç gözlemlere hassasiyet** | Birkaç aykırı gözlem (diğer yıllar −%10 ile %20 arasındayken bir yıl %200) korelasyon ve kovaryansı ciddi bozabilir. Uç gözlemler bilgi içermiyorsa **trimming** (uç gözlemleri tamamen atmak) veya **winsorizing** (uç gözlemleri daha makul bir seviyeye çekmek) uygulanabilir; bu karar **bilinçli bir yargıya** dayanmalıdır. |
| **Yanıltıcı (spurious) korelasyon** | **Korelasyon nedensellik anlamına gelmez.** Bilgisayar satışı ile lastik satışı arasındaki yüksek korelasyon tesadüften, iki seride de trend olmasından (durağan olmama) veya gelir artışı gibi üçüncü bir faktörden kaynaklanabilir. |

> [!ezber] Korelasyon kullanılırken: (i) sonucun **ekonomik anlamlılığı** sorgulanmalı, (ii) gerekirse **farklı dönem ve veri setlerinde** yeniden test edilmeli, (iii) **grafik ve ek istatistiklerle** desteklenmelidir. Temel hikâyesi olmayan yüksek korelasyonlara dayanarak strateji kurmak, yanıltıcı korelasyon tuzağıdır.

## 5. Dinamik korelasyon
- **Statik korelasyon:** belirli bir dönemdeki **ortalama** ilişki; anlık şokları yansıtmaz.
- **Dinamik korelasyon:** ilişkinin **zaman içinde nasıl evrildiğini** ölçer; şoklara çok daha hızlı tepki verir.

> [!ezber] Ampirik bulgulara göre korelasyonun seviyesi ve oynaklığı **finansal kriz dönemlerinde yükselir**. Sakin dönemlerde (ekonomik genişleme) hisseler kendi **spesifik (sistematik olmayan)** risk faktörleriyle hareket eder; krizde piyasa risk primi (beta) ve makro şoklar tüm varlıkları **aynı yöne** sürükler. Bu asimetrik yapı **sistemik riskle** ilişkilidir. Korelasyon ayrıca güçlü bir **ortalamaya dönüş (mean reversion)** eğilimi gösterir.

## 6. Çözümlü örnekler
> [!bilgi] **Örnek 2.8–2.9:** A hissesinin aylık ortalama getirisi %1,1 ve standart sapması ≈ %1,8; B'nin ortalaması %2,4 ve standart sapması ≈ %3,1; korelasyon **−0,87**. %60 A + %40 B portföyünün getirisi 0,60 × 1,1 + 0,40 × 2,4 = **%1,6**'dır. B tek başına daha riskli olsa da güçlü negatif korelasyon sayesinde portföyün riski (notlarda ≈ %0,61) **A'nın riskinin bile altına** iner: getiri artarken risk düşer. Bunun nedeni **çeşitlendirme etkisidir**.

> [!bilgi] **Örnek 2.11 (kaldıraç):** Beklenen getirisi %15 ve riski %20 olan hisse portföyüne, özkaynağın %30'u kadar %10 faizle (risksiz oran) borç eklenirse:
> E(r) = 1,30 × 0,15 − 0,30 × 0,10 = **%16,5**
> Risksiz faizin standart sapması **sıfır** olduğu için korelasyonu da sıfırdır: σ = √(1,3 × 0,2)² = **%26**.
`,
  sorular: [
    {
      s: "Portföy riskinin, varlıkların risklerinin **ağırlıklı ortalaması** olarak hesaplanamamasının nedeni hangisidir?",
      c: ["Varlıkların ağırlıklarının toplamının 1 olmaması", "Varlıkların birlikte hareketinin riski etkilemesi", "Portföy getirisinin de ağırlıklı ortalama olmaması", "Varyansın negatif değer alabilmesi", "Risksiz varlığın standart sapmasının sıfır olması"],
      d: 1,
      a: "Portföyü oluşturan varlıkların **birbirleriyle ilişkileri** (kovaryans) portföy riskinin artmasına veya azalmasına neden olur. Bu yüzden önce varlık çiftleri arasındaki kovaryans bulunur; portföy getirisi ise ağırlıklı ortalamadır.",
      k: "1009 resmi not s. 31"
    },
    {
      s: "İki hissenin getirileri arasındaki kovaryans **0,006**, standart sapmaları **%10** ve **%20**'dir. Korelasyon katsayısı kaçtır?",
      c: ["0,006", "0,03", "0,12", "0,30", "0,60"],
      d: 3,
      a: "ρ = Cov / (σ₁ × σ₂) = 0,006 / (0,10 × 0,20) = 0,006 / 0,02 = **0,30**.",
      k: "1009 resmi not s. 31"
    },
    {
      s: "Standart sapmaları **%20** ve **%30** olan iki hisseden **eşit ağırlıkla** bir portföy kuruluyor; korelasyon **0,4**'tür. Portföyün standart sapması yaklaşık kaçtır?",
      c: ["%25,00", "%17,03", "%22,36", "%21,10", "%4,45"],
      d: 3,
      a: "σₚ² = 0,5² × 0,2² + 0,5² × 0,3² + 2 × 0,5 × 0,5 × 0,4 × 0,2 × 0,3 = 0,01 + 0,0225 + 0,012 = 0,0445 → σₚ ≈ **%21,10**. %25 ağırlıklı ortalamadır; korelasyon 1'den küçük olduğu için portföy riski bunun altındadır.",
      k: "1009 resmi not s. 32"
    },
    {
      s: "Standart sapmaları **%10** ve **%20** olan, korelasyonu **−1** olan iki varlıktan **%60 – %40** ağırlıkla portföy kuruluyor. Portföyün standart sapması kaçtır?",
      c: ["%14,0", "%2,0", "%0,0", "%10,0", "%7,2"],
      d: 1,
      a: "ρ = −1 olduğunda σₚ = |w₁σ₁ − w₂σ₂| = |0,6 × 10 − 0,4 × 20| = |6 − 8| = **%2**. Varyans formülüyle: 0,0036 + 0,0064 − 0,0096 = 0,0004 → %2. %14 ağırlıklı ortalamadır.",
      k: "1009 resmi not s. 32"
    },
    {
      s: "İki değişken arasında çok güçlü ama **doğrusal olmayan** bir ilişki varsa Pearson korelasyon katsayısı için ne söylenebilir?",
      c: ["Her zaman +1 çıkar", "Her zaman −1 çıkar", "İlişkiyi tam olarak yansıtır", "Kovaryansla aynı değeri verir", "Düşük veya sıfıra yakın çıkabilir"],
      d: 4,
      a: "Korelasyon **yalnız doğrusal ilişkiyi** ölçer. İlişki güçlü ama doğrusal değilse (notlardaki borç-firma değeri örneği) korelasyon **düşük veya sıfıra yakın** çıkabilir ve ilişkiyi doğru yansıtmaz.",
      k: "1009 resmi not s. 32"
    },
    {
      s: "Veri setindeki uç gözlemleri **tamamen atmak yerine daha makul bir seviyeye çekme** işlemine ne ad verilir?",
      c: ["Trimming", "Mean reversion", "Winsorizing", "Spurious korelasyon", "Hedge"],
      d: 2,
      a: "**Winsorizing**, uç gözlemleri daha makul bir seviyeye çekmektir; **trimming** ise uçtaki birkaç gözlemi tamamen atmaktır. Notlara göre bu karar mutlaka bilinçli bir yargıya dayanmalıdır.",
      k: "1009 resmi not s. 32"
    },
    {
      s: "Bilgisayar satışı ile araç lastiği satışı arasında yüksek korelasyon bulunması için notlardaki uyarı hangisidir?",
      c: ["Korelasyon nedensellik anlamına gelmez", "Biri diğerinin nedeni olmalıdır", "İlişki doğrusal olmadığı için korelasyon düşük çıkar", "Yüksek korelasyon kârlı bir stratejinin kanıtıdır", "Korelasyon sıfıra yakın olmalıdır"],
      d: 0,
      a: "Bu bir **yanıltıcı (spurious) korelasyon** örneğidir: **korelasyon nedensellik anlamına gelmez**. İlişki tesadüfi olabilir, iki seri de trende sahip olabilir veya gelir artışı gibi üçüncü bir faktörden kaynaklanabilir.",
      k: "1009 resmi not s. 32"
    },
    {
      s: "Notlara göre varlıklar arasındaki korelasyon **finansal kriz dönemlerinde** nasıl davranır?",
      c: ["Düşer ve daha durağan bir yapıya geçer", "Değişmez", "Her zaman sıfıra iner", "Seviyesi ve oynaklığı yükselir", "İşaret değiştirip negatife döner"],
      d: 3,
      a: "Ampirik bulgulara göre korelasyonun **seviyesi ve oynaklığı kriz dönemlerinde yükselir**: piyasa risk primi ve makro şoklar tüm varlıkları aynı yöne sürükler. Sakin dönemlerde korelasyon daha durağan ve düşüktür.",
      k: "1009 resmi not s. 33"
    }
  ]
});
