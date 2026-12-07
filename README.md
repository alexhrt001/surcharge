# Surcharge

Ton carnet de muscu : séances, charges, progression. App web installable (écran d'accueil, plein écran, marche hors ligne).

- **Version normale** : `/` (avec le corps 3D)
- **Version Lite** : `/lite` (sans 3D, pour les téléphones qui chauffent ou plantent)

Même compte et mêmes données dans les deux versions et sur tous les téléphones.

## Comptes (Supabase)

1. Crée un projet sur [supabase.com](https://supabase.com).
2. **SQL Editor** : lance le script ci-dessous.
3. **Authentication → Sign In / Providers → Email** : coupe **Confirm email**.
4. **Project Settings → API** : copie l'URL du projet et la clé **anon / publishable** dans `config.js`.
   Ne mets **jamais** la clé `service_role` / `secret`.

```sql
create table public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.user_data enable row level security;
create policy "lire" on public.user_data for select using (auth.uid() = user_id);
create policy "creer" on public.user_data for insert with check (auth.uid() = user_id);
create policy "modifier" on public.user_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "effacer" on public.user_data for delete using (auth.uid() = user_id);
```

Si `config.js` est vide, l'app marche quand même mais tout reste sur le téléphone.

## Mise en ligne (Vercel)

Vercel → **Add New → Project** → importe ce dépôt → **Deploy**. Aucun réglage : ce sont des fichiers statiques.

## Installer sur le téléphone

- **iPhone (Safari)** : bouton Partager → **Sur l'écran d'accueil**.
- **Android (Chrome)** : menu ⋮ → **Installer l'application**.

Pour la version Lite, ouvre d'abord `/lite`, puis installe.
