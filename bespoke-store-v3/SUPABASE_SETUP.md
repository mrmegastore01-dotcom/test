# 🗄️ Supabase Setup Guide — The Bespoke Editorial

## 1. Create Your Supabase Project

1. Go to [supabase.com](https://supabase.com) → New Project
2. Choose a name, strong password, and region closest to your users
3. Wait ~2 minutes for provisioning

---

## 2. Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Open `supabase/schema.sql` from this project
3. Paste the entire contents and click **Run**

This creates:
- `profiles` table (auto-created on signup via trigger)
- `orders` table (full order history with JSON items)
- `cart_items` table (server-side cart for logged-in users)
- Row Level Security policies (users can only access their own data)
- Auto `updated_at` trigger on orders

---

## 3. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in from **Supabase Dashboard → Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-anon-key
SUPABASE_SERVICE_ROLE_KEY=eyJ...your-service-role-key   # server-only, never expose
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

## 4. Configure Auth

In **Supabase Dashboard → Authentication → Settings**:

- **Site URL**: `https://yourdomain.com` (or `http://localhost:3000` for dev)
- **Redirect URLs**: Add `https://yourdomain.com/account`
- **Email confirmations**: Enable (recommended for production)
- **Email templates**: Customize with your branding

---

## 5. Storage Bucket (for Logo Uploads)

1. Go to **Storage** → **New Bucket**
2. Name: `personalization-logos`
3. Set as **Private** (not public)
4. Add policy: Users can upload only to their own folder

```sql
-- Allow users to upload to their own folder
create policy "logos_upload_own"
  on storage.objects for insert
  with check (
    bucket_id = 'personalization-logos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow users to read their own logos
create policy "logos_read_own"
  on storage.objects for select
  using (
    bucket_id = 'personalization-logos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
```

---

## 6. Install Dependencies

```bash
npm install
# or
yarn install
```

---

## 7. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

---

## 🗺️ Database Tables Reference

### `profiles`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | references auth.users |
| email | text | user email |
| full_name | text | nullable |
| phone | text | nullable |
| default_address | text | nullable |
| default_city | text | nullable |

### `orders`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | primary key |
| user_id | uuid | nullable (guest orders) |
| items | jsonb | array of OrderItem |
| total_price | numeric | |
| status | enum | pending/processing/shipped/delivered/cancelled |
| payment_method | text | always "COD" |
| shipping_name | text | |
| shipping_phone | text | |
| shipping_address | text | |
| shipping_city | text | |

### `cart_items`
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | primary key |
| user_id | uuid | required |
| product_id | text | |
| personalization | jsonb | PersonalizationData |
| quantity | int | min 1 |

---

## 🔐 Security Notes

- All tables have **Row Level Security** enabled
- Users can only read/write their **own data**
- Service role key is **server-only** — never expose in client code
- Personalization text is **sanitized** (XSS stripped, max 40 chars) before DB insert
- File uploads are scoped to user-specific storage folders

---

## ⚡ Performance Notes

- Product pages use **ISR** (revalidate: 60s)
- Homepage is **SSR** with full metadata
- Images served as **AVIF/WebP** via Next.js Image optimization
- Cache TTL set to **30 days** for remote images
- Security headers applied globally via `next.config.js`
