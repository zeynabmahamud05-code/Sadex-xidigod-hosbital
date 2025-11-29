# Google OAuth Setup - Hagitaanka Google Login

## Talaabooyinka Setup-ka

### 1. Supabase Dashboard
1. Tag: https://supabase.com/dashboard/project/feaflatszkftzdzzuvyg
2. Riix **Authentication** → **Providers**
3. Raadi **Google** oo fur

### 2. Google Cloud Console
1. Tag: https://console.cloud.google.com/
2. Samayso **Project cusub** ama dooro mid jira
3. Fur **APIs & Services** → **Credentials**
4. Riix **Create Credentials** → **OAuth 2.0 Client ID**
5. Dooro **Web application**
6. Ku dar **Authorized redirect URIs**:
   ```
   https://feaflatszkftzdzzuvyg.supabase.co/auth/v1/callback
   ```

### 3. Ku dar Google Credentials Supabase
1. Copy **Client ID** iyo **Client Secret** ka Google Console
2. Ku dhig Supabase Authentication → Providers → Google
3. Enable **Google provider**
4. Save

### 4. Test Login
1. Fur website-ka: http://localhost:8080/auth
2. Riix **Ku xiriir Google**
3. Dooro Google account-kaaga
4. Waa inaad si guul leh u soo gashaa!

## Xogta Muhiimka ah

- **Supabase Project ID**: feaflatszkftzdzzuvyg
- **Supabase URL**: https://feaflatszkftzdzzuvyg.supabase.co
- **Redirect URL**: https://feaflatszkftzdzzuvyg.supabase.co/auth/v1/callback

## Database Migration

Migration cusub ayaa la sameeyay oo ku dara **city** field-ka:
```
supabase/migrations/20251125130005_add_city_to_contact_submissions.sql
```

Si aad u run garayso migration-ka:
```bash
# Haddii aad local Supabase isticmaalayso
supabase db push

# Ama production-ka
# Tag Supabase Dashboard → Database → Migrations → Run migration
```

## Contact Form Fields

Form-ka hadda wuxuu leeyahay:
- ✅ Magaca (name)
- ✅ Jinsiyada (gender)
- ✅ Magaalada (city) - CUSUB!
- ✅ Telefoonka (phone) - optional
- ✅ Adeegga (service_needed)
- ✅ Farrinta (message)

WhatsApp Number: **+252907180055**
