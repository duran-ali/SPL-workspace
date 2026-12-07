SPL.gun("1009", 37, {
  okuma: `
## Bugünün haritası
**Faktör bazlı performans analizi**: portföyün getirisini ve riskini hisse hisse değil, **risk faktörleri** üzerinden ayrıştırmak. Önce **mutlak** analiz (r_p − r_f), sonra **göreceli** analiz (r_p − r_b, faktör eğilimi), ardından **aktif pay** ve **portföy türleri**.

1. Neden faktörler?
2. Başlıca risk faktörleri
3. Mutlak faktör analizi
4. Göreceli faktör analizi
5. Aktif pay
6. Portföy türleri ve sektör rotasyonu

---

## 1. Neden faktörler?
- Faktör bazlı stratejiler risk faktör modelleri üzerine kurulan **niceliksel** yönetim teknikleridir. En önemli avantajları **çeşitlendirme** ve **daha fazla verim** potansiyelidir; getiri-risk profili de kolay belirlenir.
- Örnek: 100 varlıklı portföyün varlık bazında risk analizi **100 × 100** varyans-kovaryans matrisi ister; aynı portföy **3 risk faktörüyle** kurulursa gereken veri çok azalır.
- **Risk faktörü:** uzun dönemde **sürdürülebilir risk primi** sağlayan değişken.
- **Tek faktörlü** portföy **yoğunlaşma riskine** açıktır; krizlerde faktörler iyi performans göstermediği için büyük risk taşır. **Çok faktörlü** portföyler şoklara karşı daha dirençlidir.
- Faktör portföyleri, primi temsil eden tarafta **uzun**, temsil etmeyen tarafta **kısa** pozisyonla kurulur; portföy getirisi bu faktör getirilerine **regresyonla** bağlanır ve katsayılar **faktör duyarlılıklarıdır**.

## 2. Başlıca risk faktörleri
> [!ezber] **Faktör → anlamı → yatırım profili**
> | Faktör | Uzun − Kısa | Profil |
> |---|---|---|
> | RMRF | piyasa risk primi | piyasa (beta) odaklı |
> | SMB | küçük − büyük ölçekli | küçük ölçek odaklı |
> | HML | değer − büyüme | değer (ucuz) odaklı |
> | WML | geçmişte kazanan − kaybeden | momentum odaklı |
> | Volatilite | düşük − yüksek volatilite | düşük risk odaklı |
> | Likidite | düşük − yüksek likidite | likidite odaklı |
> | Kalite | ROE yüksek − düşük | kârlılık odaklı |
> | Enflasyon | enflasyona dayalı − nominal devlet tahvili | değer koruma odaklı |
> | Faiz oranları | uzun − kısa vadeli devlet tahvili | durasyon odaklı |
> | Kredi | düşük − yüksek kaliteli tahvil | kredi primi odaklı |
> | Reel büyüme | gerçekleşen − beklenen büyüme | sürpriz büyüme primi |

- Bunlara **dinamik faktörler** de denir: uzun dönemde prim sağlasalar da kısa dönemde konjonktüre duyarlıdır.
- **Makro faktörler** portföyün makro değişkenlerle bağını gösterir (ör. pozitif enflasyon duyarlılığı = yüksek enflasyon direnci). Akademik bulgulara göre getiri-risk profilini **temel hisse senedi faktörleri** daha iyi açıklar; makro faktörlerin açıklama gücü **yetersizdir** (menkul kıymet performansı ile makro değişkenler arasında zayıf korelasyon).

## 3. Mutlak faktör analizi
> [!ezber] **r_p − r_f = Σ (Bᵢ × Fᵢ) + α + eᵢ**
> Bᵢ: i faktörünün duyarlılığı, Fᵢ: risk primi. Σ (Bᵢ × Fᵢ) **sistematik**, α + eᵢ **sistematik olmayan** bileşendir.
> | Bileşen | Neyi temsil eder? | Nerede belirgin? |
> |---|---|---|
> | Risk faktörleri | **çeşitlendirme** | faktör odaklı portföyler |
> | Alfa | **zamanlama** ve yöneticinin performansı | agresif portföyler |
> | Hata terimi | **yoğunlaşma** | iyi çeşitlendirilmemiş, yoğun portföyler |

- r_p − r_f = risk faktör etkisi + zamanlama + yoğunlaşma. **Zamanlama + yoğunlaşma = seçim etkisi** (yöneticinin kararı); aktif stratejilerde seçim etkisi baskındır.
- Sistematik bileşeni yoğun portföyler **risk primi** odaklıdır (rewarded factors); sistematik bileşeni arka planda kalanlar **katma değer** odaklıdır (unrewarded factors).
- İyi çeşitlendirilmiş portföyde hisseye özgü riskler büyük ölçüde kaybolur; yoğun portföylerde spesifik risk yüksektir ve yoğunlaşma alfayı etkileyebilir. Alfa bazen **model hatasından** da doğabilir.
- **Örnek 9.5 (s. 224):** piyasa 0,85 × 4 = 3,4; SMB 0,40 × 3 = 1,2; HML −0,30 × 2 = −0,6; WML 0,20 × 6 = 1,2; alfa 2 → artık getiri **%7,2**. Beta 1'in altında (piyasadan düşük sistematik risk), SMB pozitif (küçük ölçek), HML negatif (**büyüme** hisseleri ağır), WML pozitif (kazananlar). Profil: büyüme ve küçük ölçek eğilimli.
- **Örnek 9.6:** açıklanan risk payı %90 → açıklanabilirlik yüksek, **yoğunlaşma düşük**; alfada zamanlama önemli rol oynar.
- **Örnek 9.7 (makro):** A portföyü enflasyon 0,80 (enflasyon direnci yüksek), durasyon 2; B portföyü beta 1,30, enflasyon −0,40, durasyon 7,50, kredi primi 1,50 → B faize **daha duyarlı** (faiz düşerse daha çok kazanır) ve **konjonktüre** daha duyarlı. A koruyucu, B agresif.

## 4. Göreceli faktör analizi
> [!ezber] **r_p − r_b = Σ (Bᵢ − B_k) × F_k + α + eᵢ**
> (Bᵢ − B_k): **faktör eğilimi (factor tilt)**; aktif getiri = **faktör eğilimi + zamanlama + yoğunlaşma**.
> Faktör eğilimi arttıkça portföy referanstan sistematik olarak daha çok ayrışır ve korelasyon azalabilir.

- **Örnek 9.8 (s. 226):** beta 1,05 / 1,00 (prim %4,5), SMB −0,30 / −0,10 (−%1,5), HML 0,40 / 0,20 (%2), volatilite 0,70 / 0,60 (%1,5): faktör eğilimi = 0,225 + 0,30 + 0,40 + 0,15 = **%1,075**; alfa %1,2 → aktif getiri **%2,275** (faktör %47, seçim %53). Profil: büyük ölçek, değer, düşük risk ağırlıklı.
- **Aktif varyans** = sistematik aktif risk (faktör eğilimlerinden) + sistematik olmayan aktif risk (**yoğunlaşmadan**). Portföy tamamen çeşitlendirilirse ikinci bileşen nötrleşir.
- **Örnek 9.9 (s. 227-228):** A portföyünde açıklanan pay %60, B'de %90 → A daha **konsantre** ve seçim etkisi baskın; B daha çeşitli ve faktör odaklı. A'da riske en çok **beta**, B'de **büyüklük** faktörü katkı yapar.

> [!dikkat] Örnek 9.9'da B'nin aktif riski
> A'nın toplam aktif varyansı %0,49 → aktif risk **%7** (doğru). B'nin bileşenleri toplamı %0,40 ise karekökü ≈ **%6,3** olmalı; notlar **%2** yazıyor (bu %0,04'lük varyansa karşılık gelir). "A, B'ye göre daha fazla aktif risk taşır" yorumu yine geçerli, ama B'nin aktif riski sorulmadı.

## 5. Aktif pay (active share)
> [!ezber] **AS = ½ × Σ |w_p − w_b|**
> Hedef portföyün referansla **benzerlik** düzeyini ölçer; hesaplaması aktif riske göre çok basittir. AS = %80 → portföy referanstan %80 ayrışmış, %20 benziyor.

- Örnek (s. 228): ağırlıklar %15 / %25 / %30 / %30, referans %25'er → ½ × (10 + 0 + 5 + 5) = **%10** → portföy referansla %90 örtüşüyor.

> [!dikkat] Aktif pay örneğindeki yazım hatası
> Hesap satırında ilk fark |15 − 25| = 10 yerine **5** yazılmış ve sonuç **%7,5** çıkmış; hemen ardından metin doğru değeri (**%10**, %90 örtüşme) kullanıyor. Doğrusu %10.

- Bulgular: faktör eğilimi arttıkça **aktif risk artar**; faktör eğilimi nötrse aktif riski **aktif pay** şekillendirir; spesifik risk arttıkça aktif risk artar.

## 6. Portföy türleri ve sektör rotasyonu
> [!ezber] **Aktif pay ve aktif risk**
> | Portföy türü | Yapı | Aktif pay | Aktif risk |
> |---|---|---|---|
> | Hisse seçici | çeşitlendirilmiş | Yüksek | Düşük |
> | Faktör portföyü | çeşitlendirilmiş | Düşük | Düşük |
> | Faktör portföyü | konsantre | Yüksek | Yüksek |
> | Hisse seçici | konsantre | Yüksek | Yüksek |
> Uygulamada **aktif risk %7 ve üzeri**, **aktif pay %70 ve üzeri** yüksek kabul edilir (standart bir eşik yoktur).

- **Aktif payı yüksek, aktif riski düşük** (hisse seçici + çeşitlendirilmiş) portföylerin **alfa potansiyeli en yüksektir**; bunlar **aşağıdan yukarıya (bottom-up)** kurulur. Hisse seçici + konsantre portföylerde aktif risk de yüksektir; performansın önemli kısmı yoğunlaşmadan gelir.
- **Sektör rotasyonu:** konjonktüre göre uygun sektöre yönelen aktif strateji; **yukarıdan aşağıya (top-down)** kurulur, hem aktif hem mutlak olarak yüksek risk taşır, sık revize edildiği için agresiftir ve öne çıkan bileşen **zamanlamadır**.
- **Örnek 9.10:** X (aktif risk %2,5, aktif pay 0,75, R² %90) hisse seçici + çeşitlendirilmiş; Y (%8,5, 0,73, R² %76) hisse seçici + konsantre.
- **Örnek 9.11:** A (toplam risk %11,5, aktif risk %6,5, aktif pay 0,40) düşük alfa potansiyelli; B (%10, %2,4, 0,77) verimlilik açısından daha başarılı.
- **Örnek 9.12:** ABC (getiri %11,5; faktör katkısı %8, seçim %3,5; aktif risk %9,5; aktif pay 0,40; R² 0,70) → **sektör rotasyonu**; XYZ (%11; faktör %10,5, seçim %0,5; aktif risk %1,5; aktif pay 0,38; R² 0,98) → iyi çeşitlendirilmiş **faktör portföyü**. ABC'nin alfası daha yüksek, ama risk başına XYZ daha verimli.
`,
  sorular: [
    {
      s: "Notlara göre portföyün **tek bir risk faktörü** üzerinden kurulmasının dezavantajı nedir?",
      c: ["Yoğunlaşma riskine açık olması", "Varyans-kovaryans matrisinin varlık sayısı kadar büyümesi", "Uzun dönemde hiçbir risk primi sağlayamaması", "Aktif payının ve aktif riskinin her zaman sıfır olması", "Regresyonla duyarlılık tahmin edilememesi"],
      d: 0,
      a: "Tek faktörlü portföyler **yoğunlaşma riskine** maruz kalır; çalışmalar kriz dönemlerinde risk faktörlerinin iyi performans göstermediğini ortaya koymuştur. Çok faktörlü portföylerde çeşitlendirme daha verimli olduğu için şoklara karşı daha dirençlidir. Faktör yaklaşımı zaten veri ihtiyacını (100 × 100 matris yerine birkaç faktör) **azaltır**.",
      k: "1009 resmi not s. 221"
    },
    {
      s: "Risk faktörleri tablosunda **WML** faktörü hangi uzun-kısa pozisyonu ve hangi yatırım profilini temsil eder?",
      c: ["Değer hisseleri − büyüme hisseleri; değer odaklı", "Küçük ölçekli − büyük ölçekli; küçük ölçek odaklı", "Düşük volatilite − yüksek volatilite; düşük risk odaklı", "Geçmişte kazanan − kaybeden hisseler; momentum odaklı", "ROE'si yüksek − düşük olanlar; kârlılık odaklı"],
      d: 3,
      a: "**WML** (winners minus losers) geçmişte **kazanan** hisselerde uzun, **kaybeden** hisselerde kısa pozisyondur ve **momentum** odaklı profili temsil eder. Değer − büyüme **HML**, küçük − büyük **SMB**, düşük − yüksek volatilite **volatilite**, yüksek − düşük ROE **kalite** faktörüdür.",
      k: "1009 resmi not s. 222"
    },
    {
      s: "Akademik araştırmalara göre portföylerin getiri-risk profilini açıklamada **makroekonomik faktörler** ile **temel hisse senedi faktörleri** nasıl karşılaştırılır?",
      c: ["Makro faktörler daha başarılıdır; menkul kıymetlerle güçlü korelasyonları vardır", "İkisinin açıklama gücü aynıdır", "Makro faktörler yalnızca tahvil portföylerini açıklayamaz", "Temel faktörler yalnızca kısa dönemde açıklayıcıdır", "Temel faktörler daha başarılıdır; makro faktörlerin açıklama gücü yetersizdir"],
      d: 4,
      a: "Araştırmalara göre getiri-risk profili **temel hisse senedi faktörleriyle** daha başarılı açıklanır; **makroekonomik faktörlerin** açıklama gücü yeterli değildir. Bu, menkul kıymet performansı ile makro değişkenler arasında **zayıf korelasyon** olduğuna işarettir. Makro faktörler yine de portföyün makro bağlantısını (ör. enflasyon direnci) gösterir.",
      k: "1009 resmi not s. 222"
    },
    {
      s: "Bir portföyün faktör duyarlılıkları ve primleri şöyledir: piyasa **1,1 × %5**, SMB **−0,2 × %2**, HML **0,5 × %3**; alfa **%1**'dir. Mutlak faktör modeline göre portföyün **risksiz faizi aşan getirisi** kaçtır?",
      c: ["%6,60", "%7,10", "%7,60", "%8,40", "%11,00"],
      d: 2,
      a: "r_p − r_f = 1,1 × 5 + (−0,2) × 2 + 0,5 × 3 + 1 = 5,5 − 0,4 + 1,5 + 1 = **%7,60**. Alfayı unutmak %6,60'ı, SMB'nin eksi işaretini atlamak %8,40'ı, piyasa betasını 1 almak %7,10'u, duyarlılıkları yok sayıp primleri toplamak %11'i verir.",
      k: "1009 resmi not s. 222-224"
    },
    {
      s: "Mutlak faktör analizinde r_p − r_f = risk faktör etkisi + zamanlama + yoğunlaşma biçiminde yazıldığında, **zamanlama ve yoğunlaşma** bileşenleri birlikte neyi ortaya koyar?",
      c: ["Çeşitlendirme etkisini", "Seçim etkisini", "Piyasa risk primini", "Faktör eğilimini", "Pasif (referans) performansı"],
      d: 1,
      a: "Zamanlama (alfa) ve yoğunlaşma (hata terimi) birlikte **hisse senedi seçim etkisini** oluşturur ve yöneticinin kararını temsil eder; model r_p − r_f = risk faktör etkisi + seçim etkisi olarak sadeleşir. Risk faktörleri ise **çeşitlendirmeyi** temsil eder. Aktif stratejilerde seçim etkisi daha baskındır.",
      k: "1009 resmi not s. 223"
    },
    {
      s: "Bir portföyün ve referansın faktör duyarlılıkları: piyasa **1,1 / 1,0** (prim %5), SMB **0,3 / 0,0** (prim %2), HML **−0,2 / 0,1** (prim %3); portföyün alfası **%0,8**'dir. Portföyün **aktif getirisi** kaçtır?",
      c: ["%0,20", "%1,00", "%2,00", "%2,80", "%6,30"],
      d: 1,
      a: "Faktör eğilimi = (1,1 − 1,0) × 5 + (0,3 − 0) × 2 + (−0,2 − 0,1) × 3 = 0,5 + 0,6 − 0,9 = %0,20; aktif getiri = 0,20 + 0,80 = **%1,00**. %0,20 yalnız faktör eğilimidir; HML eğiliminin işaretini atlamak %2,00 ya da %2,80'i, referans duyarlılıklarını hiç çıkarmamak %6,30'u verir.",
      k: "1009 resmi not s. 225-226"
    },
    {
      s: "Dört hisseli bir portföyün ağırlıkları **%40, %30, %20, %10**; referans portföyde her hissenin ağırlığı **%25**'tir. Portföyün referans portföyle **örtüşme (benzerlik)** oranı kaçtır?",
      c: ["%10", "%20", "%40", "%60", "%80"],
      d: 4,
      a: "Aktif pay = ½ × (|40 − 25| + |30 − 25| + |20 − 25| + |10 − 25|) = ½ × 40 = **%20**; benzerlik = 100 − 20 = **%80**. ½ ile çarpmayı unutmak %40'ı (ve benzerliği %60 sanmayı) getirir; %20 aktif payın kendisidir, benzerlik değil.",
      k: "1009 resmi not s. 228"
    },
    {
      s: "Notlara göre **aktif payı yüksek, aktif riski düşük** olan ve alfa potansiyeli en yüksek bulunan portföy türü hangisidir?",
      c: ["Hisse seçici ve çeşitlendirilmiş portföy", "Hisse seçici ve konsantre portföy", "Faktör odaklı ve konsantre portföy", "Yukarıdan aşağıya kurulan sektör rotasyon portföyü", "Faktör odaklı ve çeşitlendirilmiş portföy"],
      d: 0,
      a: "**Hisse seçici + çeşitlendirilmiş** portföylerde aktif pay yüksek, aktif risk düşüktür; aktif ağırlık arttıkça alfa potansiyeli ve risk başına verimlilik yükselir. Bunlar **aşağıdan yukarıya (bottom-up)** kurulur. Konsantre portföylerde aktif risk de yüksektir; çeşitlendirilmiş faktör portföyünde aktif pay düşüktür; sektör rotasyonu yukarıdan aşağıya kurulur ve yüksek risk taşır.",
      k: "1009 resmi not s. 229-230"
    }
  ]
});
