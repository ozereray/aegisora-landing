# Aegisora — Landing Page

Statik site (HTML/CSS/JS, build adımı yok). GitHub'a push edip Vercel'e bağladığında otomatik yayına girer.

## 📁 Yapı

```
index.html              → Ana landing page
blog/index.html         → Blog liste sayfası
blog/agent-governance-101.html → Örnek blog yazısı (yeni yazılar için şablon)
css/style.css           → Tüm tasarım sistemi (renkler, tipografi, layout)
js/main.js              → Canlı "agent activity ledger" animasyonu + form gönderimi
assets/                 → Logo (SVG) ve favicon
robots.txt, sitemap.xml → SEO
```

## 1) Waitlist formunu aktif et (Formspree — ücretsiz)

Form şu an submit olduğunda hiçbir yere gitmiyor çünkü `action="https://formspree.io/f/YOUR_FORM_ID"` placeholder duruyor. Bunu 2 dakikada gerçek bir endpoint'e bağlayabilirsin:

1. https://formspree.io adresine git, ücretsiz hesap aç (email ile).
2. "New Form" oluştur, ismini `Aegisora Waitlist` koy.
3. Sana verilen form endpoint'ini kopyala — şuna benzer bir şey olacak:
   `https://formspree.io/f/xxxxabcd`
4. Bu projede **2 yerde** `YOUR_FORM_ID` yazan kısmı bul ve değiştir:
   - `index.html` içinde hero formu (`id="waitlistFormHero"`)
   - `index.html` içinde final CTA formu (`id="waitlistFormFinal"`)
5. Formspree ücretsiz plan ayda 50 gönderim destekliyor — başlangıç için fazlasıyla yeterli, ilerde ihtiyaç olursa yükseltebilirsin.

Kayıt olan her email adresi Formspree panelinde ve bağladığın email adresine bildirim olarak düşer.

## 2) GitHub'a push et

```bash
cd aegisora-landing
git init
git add .
git commit -m "Aegisora landing page"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/aegisora-landing.git
git push -u origin main
```

(Önce GitHub.com üzerinde boş bir `aegisora-landing` reposu oluşturman gerekiyor — README/gitignore eklemeden, boş repo olarak.)

## 3) Vercel'e deploy et

1. https://vercel.com → GitHub hesabınla giriş yap.
2. "Add New Project" → az önce push ettiğin `aegisora-landing` reposunu seç.
3. Framework Preset: **Other** (statik site, build komutu gerekmiyor).
4. "Deploy" butonuna bas — 30 saniye içinde bir `*.vercel.app` linki alacaksın.

## 4) aegisora.ai domain'ini bağla

1. Vercel projende → **Settings → Domains**.
2. `aegisora.ai` yaz, "Add" de.
3. Vercel sana bir A kaydı veya CNAME kaydı verecek.
4. Domain'i satın aldığın yerin (GoDaddy, Namecheap, Google Domains vb.) DNS ayarlarına git, Vercel'in verdiği kaydı ekle.
5. DNS yayılması genelde 10 dakika - birkaç saat sürer, sonra `aegisora.ai` canlı olur.

## Notlar

- Her yeni blog yazısı için `blog/agent-governance-101.html` dosyasını kopyalayıp içeriğini değiştirmen yeterli — sonra `blog/index.html` içindeki listeye bir satır ekle.
- Sosyal görsel (`og:image`) için `assets/og-image.png` (1200x630px) eklemen önerilir — şu an referans veriyor ama dosya yok, LinkedIn/X paylaşımlarında görsel önizleme istiyorsan bunu eklemelisin.
