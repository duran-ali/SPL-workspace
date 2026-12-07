SPL.gun("1009", 36, {
  okuma: `
## Bugünün haritası
Performansın **kaynakları**: ek getiri nereden geldi (**BHB modeli**: varlık dağılımı, varlık seçimi, etkileşim) ve risk nereden geliyor (**mutlak** ve **aktif risk katkısı**). Sonra performansın **değerlendirilmesi**: hangi ölçüt neyi ölçer, beceri mi şans mı?

1. Aktif ve pasif performans
2. BHB modeli ve örnek
3. Riskin kaynakları: mutlak risk katkısı
4. Aktif risk katkısı
5. Performans değerlendirmesi

---

## 1. Aktif ve pasif performans
- **Bileşen analizi**, performansın kaynaklarını sistematik olarak ortaya koyar; hangi faktörün getiriye ya da riske nasıl katkı yaptığını belirler.
- **Getirinin kaynakları (return attribution):** geçmiş performansa katkı yapan ve yapmayan unsurları belirler; sonuca göre portföy yeniden şekillenebilir.

> [!ezber] **r_p = r_b + (r_p − r_b)**
> r_b: referans portföyün performansı = **pasif performans**; (r_p − r_b): **aktif performans**.
> Agresif portföylerde aktif performans belirleyicidir; **endekse dayalı** portföylerde performans daha çok referansa bağlıdır.

## 2. BHB modeli (Brinson-Hood-Beebower)
> [!ezber] **Aktif getirinin üç bileşeni**
> - **Varlık dağılımı (asset allocation)**, aynı zamanda **piyasa zamanlaması**: A = Σ (w_p − w_b) × r_b
> - **Varlık seçimi (security selection)**: S = Σ (r_p − r_b) × w_b
> - **Etkileşim (interaction)**: I = Σ (r_p − r_b) × (w_p − w_b)
> - **r_p − r_b = A + S + I**
> Hesap tek dönem için aritmetik yapılır; çok dönemde kümülatif etki için **geometrik** yöntem gerekir.

Notlardaki örnek (s. 214-215):

| Sektör | w_p | w_b | r_p | r_b | Dağılım | Seçim | Etkileşim | Katkı |
|---|---|---|---|---|---|---|---|---|
| Enerji | %60 | %50 | %20 | %15 | %1,5 | %2,5 | %0,5 | %4,5 |
| Sanayi | %30 | %20 | %10 | %12 | %1,2 | −%0,4 | −%0,2 | %0,6 |
| Teknoloji | %10 | %30 | %8 | %10 | −%2 | −%0,6 | %0,4 | −%2,2 |
| Toplam | | | %15,8 | %12,9 | %0,7 | %1,5 | %0,7 | %2,9 |

- Dağılım + seçim = %2,2; ek getirinin tamamına (%2,9) ulaşmak için **etkileşim** bileşeni gerekir.
- Yorum örnekleri: teknolojide **negatif aktif ağırlık** (az ağırlık) ama pozitif sektör getirisi → dağılım etkisi **negatif**; teknolojide hem az ağırlık hem düşük seçim performansı → etkileşim **pozitif** (−0,2 × −2).

## 3. Riskin kaynakları: mutlak risk katkısı
- Yalnızca getiriye bakmak yetmez; pozitif getiri yüksek riskle elde edilmiş olabilir. **Riskin kaynakları (risk attribution)** analizinde temel veri **varyans-kovaryans matrisidir**.
- **Mutlak risk** = portföyün standart sapması (piyasa karşısındaki oynaklığı).

> [!ezber] **Varlığın mutlak riske katkısı**
> Katkı(i) = Σⱼ wᵢ × wⱼ × Cov(i, j) / Var_p
> Kendi varyans terimi (wᵢ² × σᵢ²) + diğer varlıklarla kovaryans terimlerinin **yarısı** (wᵢ × wⱼ × Cov).

- Örnek (s. 216-217): ağırlıklar %50 / %30 / %20; Var_p = 0,008505, σ_p ≈ %9,2. X'in katkısı 0,0025 + 0,00045 + 0,0002 = 0,00315 → **%37**; Y %35,5; Z %27,5. Riskin en çoğu X'ten gelir; X'in performansı yetersizse ağırlığı azaltılabilir.

## 4. Aktif risk katkısı
> [!ezber] **Aktif risk = σ(r_p − r_b)**
> Aktif varyans: AV = Σᵢ Σⱼ (w_pi − w_bi) × (w_pj − w_bj) × Cov(i, j); aktif ağırlıklarla mutlak risk hesabının aynısı.

**Mutlak ve aktif risk için kurallar**
- Varlığın **volatilitesi** artarsa toplam risk katkısı **artar**.
- Varlığın **diğer varlıklarla korelasyonu** artarsa toplam riske katkısı **yükselir**.
- Varlığın **referans portföyle korelasyonu** yüksekse aktif riski **düşük** olur.
- Varlığın portföy ağırlığı **referanstaki ağırlığına yakınsa** aktif riski **düşük** olur.
- Mutlak riski yüksek bir varlığın aktif riski düşük olabilir (ya da tersi); ikisi farklı kavramlardır.

- Örnek (s. 218): portföy %60 / %40, endeks %50 / %50, σ_A = %20, σ_B = %15, korelasyon 0,3 → Cov = 0,009; AV = 0,1² × 0,04 + 0,1² × 0,0225 + 2 × 0,1 × (−0,1) × 0,009 = 0,000445 → aktif risk ≈ **%2,1**. A'nın payı ≈ **%69,6**, B'nin ≈ %30,4: portföyün endeksten %2,1 sapması beklenir ve bunun yaklaşık %70'i A'dan gelir.

## 5. Performans değerlendirmesi (performance appraisal)
- Analizin son aşamasıdır: kaynakların etkinliği, yatırım amaçlarıyla uyum ve yöneticinin başarısı **niteliksel ve niceliksel** olarak değerlendirilir. Önce referansa göre kıyaslanır, sonra yatırım amaçlarıyla uyumu kontrol edilir.

> [!ezber] **Ölçütler ve kriterleri**
> | Ölçüt | Tür | Kriter |
> |---|---|---|
> | Sharpe | Mutlak | Toplam risk |
> | Treynor | Mutlak | Sistematik risk |
> | M² | Mutlak | Normalize edilmiş risk |
> | Sortino | Mutlak | Aşağı yönlü risk |
> | Değerlendirme ölçütü | Mutlak | Spesifik risk |
> | Bilgi ölçütü | Göreceli | Aktif risk |
> | Yakalama ölçütü | Göreceli | Piyasa duyarlılığı |

- Sharpe ve Sortino için uygulamada **1,00** düzeyi genellikle kabul edilebilir sayılır; ama eşik tek başına yetmez, uygun bir referansla karşılaştırma gerekir.
- Dört soru: göreli ve mutlak performans ne durumda? Belirleyici bileşenler neler? Risk performansla uyumlu mu? **Şans** ne kadar etkili?
- **Aktif strateji:** endeksin üzerinde performans hedefi, sürekli analiz ve varlık dağılımı değişikliği, genellikle **daha yüksek risk**. **Pasif strateji:** endeksi takip, seyrek değişiklik, genellikle **daha düşük risk**.

> [!ezber] **Beceri mi, şans mı?** (şans ağır basarsa performans sürdürülemez)
> - **Değerlendirme ölçütü** yükseldikçe şans faktörü **azalır**.
> - Alfa **Student t testiyle** sınanır; sıfırdan anlamlı farklıysa performans beceriye bağlıdır.
> - Alfanın tarihsel **kalıcılığına** bakılır: kararlı alfa beceriyi, kararsız alfa şansı gösterir.

- **Örnek 9.4 (s. 220-221):** aynı endeksi esas alan iki portföy. Portföy 1: getiri %12, σ %14, aktif risk %6, bilgi ölçütü 0,50, yukarı/aşağı yakalama 120/90, alfa %2. Portföy 2: %10, σ %12, aktif risk %3, bilgi ölçütü 0,33, yakalama 95/70, alfa %0,8. Endeks %9, σ %11.
  - Portföy 2 endekse daha yakın risk profiliyle **daha iyi çeşitlendirilmiş**; Portföy 1 daha yoğunlaşmış.
  - **Göreceli** olarak Portföy 1 üstün: bilgi ölçütü daha yüksek, yükselişte endeksi geçiyor (120). Düşüşte ikisi de iyi, Portföy 2 daha iyi (70).
  - Profil: Portföy 1 aktif ve agresif, Portföy 2 endekse dayalı ve pasif. Tek bir ölçüte bakarak karar verilmez.

> [!dikkat] Örnek 9.4'teki Sharpe değerleri
> Tablodaki Sharpe ölçütleri (0,71 / 0,83 / 0,64) aynı risksiz faizle üretilemiyor: 0,71 ve 0,64 yaklaşık %2'lik risksiz faize, Portföy 2'nin 0,83'ü ise ≈ %0'a karşılık geliyor. %2 ile Portföy 2'nin Sharpe'ı ≈ 0,67 olur ve "mutlak performansta Portföy 2 daha başarılı" yorumu tersine döner. Bu kısım sorularda kullanılmadı.
`,
  sorular: [
    {
      s: "BHB modelinde aktif getiriyi oluşturan bileşenlerden hangisi **piyasa zamanlaması** olarak da ifade edilir?",
      c: ["Varlık seçimi", "Etkileşim", "Pasif performans", "Spesifik risk", "Varlık dağılımı"],
      d: 4,
      a: "BHB modelinin üç bileşeni: **varlık dağılımı** (ağırlıkların getiriye etkisi; aynı zamanda **piyasa zamanlaması**), **varlık seçimi** (seçilen bireysel varlıkların etkisi) ve **etkileşim** (ikisinin birlikte etkisi). r_p − r_b = A + S + I.",
      k: "1009 resmi not s. 213"
    },
    {
      s: "Bir portföy A sektörüne **%70**, B sektörüne **%30** ağırlık vermiştir; referans portföyde ağırlıklar **%50 / %50**'dir. Referans portföyde A sektörü **%10**, B sektörü **%8** getirmiştir. BHB modeline göre **toplam varlık dağılımı etkisi** kaçtır?",
      c: ["%0,00", "%0,40", "%0,80", "%1,20", "%2,00"],
      d: 1,
      a: "A = Σ (w_p − w_b) × r_b = (0,70 − 0,50) × 10 + (0,30 − 0,50) × 8 = 2,0 − 1,6 = **%0,40**. Yalnızca A sektörünün etkisini almak %2,00'yi verir; B'deki eksik ağırlığın −%1,6'lık etkisi de hesaba katılmalıdır.",
      k: "1009 resmi not s. 213-214"
    },
    {
      s: "Aynı portföyde (ağırlıklar %70 / %30, referans %50 / %50) A sektörünün getirisi portföyde **%12**, referansta **%10**; B sektörünün getirisi portföyde **%6**, referansta **%8**'dir. BHB modeline göre **toplam varlık seçimi etkisi** kaçtır?",
      c: ["%0,00", "%0,40", "%0,80", "%1,00", "%1,20"],
      d: 0,
      a: "S = Σ (r_p − r_b) × w_b = (12 − 10) × 0,50 + (6 − 8) × 0,50 = 1,0 − 1,0 = **%0,00**. Seçimde referans ağırlıkları kullanılır. Portföy ağırlıklarıyla hesaplamak (0,70 × 2 − 0,30 × 2 = 0,80) seçim ile etkileşimi karıştırır; etkileşim ayrıca (2 × 0,20) + (−2 × −0,20) = %0,80'dir ve toplam aktif getiri %1,20'dir.",
      k: "1009 resmi not s. 213-215"
    },
    {
      s: "İki varlıklı bir portföyde ağırlıklar **X %70**, **Y %30**; Var(X) = 0,04, Var(Y) = 0,09, Cov(X, Y) = 0,012'dir. Portföy varyansı 0,03274 ise **X'in portföy riskine katkısı** yaklaşık yüzde kaçtır?",
      c: ["%32,4", "%59,9", "%67,6", "%70,0", "%75,3"],
      d: 2,
      a: "Katkı(X) = w_X² × Var(X) + w_X × w_Y × Cov = 0,49 × 0,04 + 0,70 × 0,30 × 0,012 = 0,0196 + 0,00252 = 0,02212 → 0,02212 / 0,03274 ≈ **%67,6**. Kovaryansı yok saymak %59,9'u, kovaryans teriminin tamamını X'e yazmak %75,3'ü verir; %70 yalnızca ağırlıktır, %32,4 Y'nin payıdır.",
      k: "1009 resmi not s. 216-217"
    },
    {
      s: "Notlara göre mutlak risk ve aktif risk katkısı ile ilgili aşağıdaki ifadelerden hangisi **yanlıştır**?",
      c: ["Varlığın volatilitesi yükselirse toplam risk katkısı artar", "Varlığın referans portföyle korelasyonu yüksekse aktif riski düşük olur", "Varlığın ağırlığı referanstaki ağırlığına yakınsa aktif riski düşük olur", "Varlığın diğer varlıklarla korelasyonu artarsa toplam riske katkısı azalır", "Mutlak riski yüksek bir varlığın aktif riski düşük olabilir"],
      d: 3,
      a: "Bir varlığın portföydeki **diğer varlıklarla korelasyonu arttığında** toplam riske katkısı **yükselir**, azalmaz. Diğer ifadeler notlardaki kurallardır: volatilite ↑ → katkı ↑; referansla korelasyon yüksek → aktif risk düşük; ağırlık referansa yakın → aktif risk düşük; mutlak ve aktif risk farklı kavramlardır.",
      k: "1009 resmi not s. 217"
    },
    {
      s: "Portföy ağırlıkları **A %70, B %30**, endeks ağırlıkları **%50 / %50**; σ_A = %20, σ_B = %10, A ile B'nin kovaryansı **0,01**'dir. Portföyün **aktif riski** yaklaşık kaçtır?",
      c: ["%3,46", "%4,00", "%4,47", "%5,29", "%6,00"],
      d: 0,
      a: "Aktif ağırlıklar +0,20 ve −0,20. AV = 0,2² × 0,04 + 0,2² × 0,01 + 2 × 0,2 × (−0,2) × 0,01 = 0,0016 + 0,0004 − 0,0008 = 0,0012 → aktif risk = √0,0012 ≈ **%3,46**. Kovaryansı yok saymak %4,47'yi, kovaryans terimini eksi yerine artı almak %5,29'u verir.",
      k: "1009 resmi not s. 217-218"
    },
    {
      s: "Portföy performansında **şans faktörünün** etkisini anlamak için notlarda önerilen yöntemlerle ilgili hangisi doğrudur?",
      c: ["Değerlendirme ölçütü yükseldikçe şans faktörünün etkisi artar", "Alfanın sıfırdan anlamlı farklı çıkması performansın şansa bağlı olduğunu gösterir", "Kararsız bir alfa yöneticinin becerisinin ağır bastığını gösterir", "Şans etkisi yalnızca pasif portföylerde araştırılır", "Alfa Student t testiyle sınanır; anlamlı alfa beceriye işaret eder"],
      d: 4,
      a: "Alfa **Student t testiyle** sınanır; sıfırdan anlamlı farklı çıkması performansın şanstan çok **beceriye** bağlı olduğunu gösterir. **Değerlendirme ölçütü** yükseldikçe şans faktörü **azalır**. Alfa tarihsel olarak **kararlıysa** beceri, kararsızsa şans ağır basar. Bu araştırma özellikle **aktif** portföyler için önemlidir.",
      k: "1009 resmi not s. 219-220"
    },
    {
      s: "Performans değerlendirme ölçütleri ile esas aldıkları kriterler eşleştirildiğinde hangisi **yanlış** eşleştirilmiştir?",
      c: ["Sortino ölçütü – Aşağı yönlü risk", "Bilgi ölçütü – Sistematik risk", "Değerlendirme ölçütü – Spesifik risk", "Yakalama ölçütü – Piyasa duyarlılığı", "M² ölçütü – Normalize edilmiş risk"],
      d: 1,
      a: "Bilgi ölçütünün kriteri **aktif risktir** (takip hatası); sistematik risk **Treynor** ölçütünün kriteridir. Sharpe toplam risk, Sortino aşağı yönlü risk, M² normalize edilmiş risk, değerlendirme ölçütü spesifik risk (hepsi mutlak); bilgi ve yakalama ölçütleri göreceli ölçütlerdir.",
      k: "1009 resmi not s. 219"
    }
  ]
});
