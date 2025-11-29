# 🎯 Dhammaystir Setup - Talaabooyinka Ugu Dambeeya

## ✅ Waxa la Dhammeeyay

1. ✅ Mobile Menu (Hamburger) - shaqeynaya
2. ✅ Google Login - diyaar
3. ✅ Contact Form - city field lagu daray
4. ✅ WhatsApp Integration - +252907180055
5. ✅ Logo Component - diyaar (kaliya sawirka kaydi)

## ⚠️ 2 Tallaabo oo Hadda u Baahan

### 1️⃣ KAYDI LOGO SAWIRKA

**Tallaabada Fudud:**
1. Fur folder-kan: `C:\Users\Zaynu\Desktop\sadex-xidig-hospital-main\public\`
2. Kaydi sawirka logo-ga halkaas
3. Magacayso: **logo.png**
4. Refresh website-ka (Ctrl + Shift + R)

**Ama isticmaal command:**
```cmd
copy "C:\Users\Zaynu\Desktop\logo.png" "public\logo.png"
```

### 2️⃣ HAGAAJI DATABASE-KA

**Tallaabada Fudud:**
1. Fur: https://supabase.com/dashboard/project/feaflatszkftzdzzuvyg
2. Riix **SQL Editor** (bidix dhinaca)
3. Copy-garee code-kan oo riix **RUN**:

```sql
ALTER TABLE public.contact_submissions 
ADD COLUMN IF NOT EXISTS city TEXT NOT NULL DEFAULT 'Muqdisho';
```

**Ama fur file-ka:** `RUN_THIS_IN_SUPABASE.sql` oo copy-garee code-ka

## 🧪 Sida loo Tijaabinayo

### Test 1: Logo
1. Fur: http://localhost:8080/
2. Eeg navigation bar (kor) - logo waa inuu muuqday
3. Eeg hero section (dhexe) - logo waa inuu muuqday
4. Fur: http://localhost:8080/auth - logo waa inuu muuqday

### Test 2: Mobile Menu
1. Fur: http://localhost:8080/
2. Browser-ka ku samee responsive mode (F12 → Toggle device toolbar)
3. Eeg hamburger icon (☰) - waa inuu muuqday
4. Riix icon-ka - menu waa inuu soo baxay

### Test 3: Contact Form
1. Fur: http://localhost:8080/
2. Scroll down ilaa "Nala Soo Xiriir"
3. Buuxi form-ka:
   - Magaca: Test User
   - Telefoonka: +252612345678
   - Jinsiyada: Lab
   - Magaalada: Muqdisho ← CUSUB!
   - Adeegga: Daryeelka Wadnaha
   - Farrinta: Test message

4. Riix "Dir WhatsApp"
5. WhatsApp waa inuu furmay message-ka diyaar ah

### Test 4: Google Login
1. Fur: http://localhost:8080/auth
2. Riix "Ku xiriir Google"
3. Dooro Google account-kaaga
4. Waa inaad soo gashay

**NOTE:** Google login wuxuu u baahan yahay Supabase OAuth setup. Eeg `GOOGLE_OAUTH_SETUP.md`

## 📊 Database Schema (Dhammaystiran)

```sql
contact_submissions:
- id (UUID)
- name (TEXT)
- gender (TEXT) - 'male' or 'female'
- city (TEXT) ← CUSUB!
- service_needed (TEXT)
- message (TEXT)
- phone (TEXT) - optional
- created_at (TIMESTAMP)
```

## 🔗 Links Muhiim ah

- **Website**: http://localhost:8080/
- **Supabase Dashboard**: https://supabase.com/dashboard/project/feaflatszkftzdzzuvyg
- **SQL Editor**: https://supabase.com/dashboard/project/feaflatszkftzdzzuvyg/sql
- **WhatsApp**: +252907180055

## 📁 Files Muhiim ah

- `RUN_THIS_IN_SUPABASE.sql` - Database fix code
- `GOOGLE_OAUTH_SETUP.md` - Google login setup
- `LOGO_SETUP.md` - Logo kaydin talaabooyinka
- `XALKA_DEGDEGGA.md` - Quick fixes

## ❌ Haddii Wax Khalad ah Dhaco

### Logo ma muuqan
```cmd
# Hubi in file-ku jiro
dir public\logo.png

# Haddii ma jirin, kaydi sawirka
copy "path\to\your\logo.png" "public\logo.png"
```

### Form-ka ma shaqeynayo
1. Fur Supabase SQL Editor
2. Run: `ALTER TABLE public.contact_submissions ADD COLUMN IF NOT EXISTS city TEXT NOT NULL DEFAULT 'Muqdisho';`
3. Tijaabi form-ka mar kale

### Google Login ma shaqeynayo
1. Fur Supabase Dashboard → Authentication → Providers
2. Enable Google provider
3. Eeg `GOOGLE_OAUTH_SETUP.md` talaabooyinka

## ✅ Final Checklist

- [ ] Logo sawirka waa la kaydiay `public/logo.png`
- [ ] Database migration waa la run garay Supabase-ka
- [ ] Website-ka waa la refresh garay
- [ ] Mobile menu waa shaqeynaya
- [ ] Contact form waa shaqeynaya
- [ ] WhatsApp waa furmaya
- [ ] Logo-gu waa muuqday meel kasta

---

## 🎉 Guul!

Hadda website-ka waa **100% diyaar**!

**2 Tallaabo kaliya:**
1. Kaydi logo sawirka → `public/logo.png`
2. Run SQL code-ka → Supabase SQL Editor

**Kadibna wax walba waa shaqeynayaan!** 🚀
