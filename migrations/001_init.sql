create table if not exists leads (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  listing_slug text not null,
  visitor_type text not null,
  full_name text not null,
  email text not null,
  phone text,
  street_address text,
  preferred_time text,
  notes text,
  notify_sold boolean,
  notify_nearby boolean,
  want_valuation boolean
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_listing_slug_idx on leads (listing_slug);

create table if not exists sign_assignments (
  sign_number integer primary key,
  listing_slug text not null default '',
  updated_at timestamptz not null default now()
);

insert into sign_assignments (sign_number, listing_slug)
values
  (1, '1608-dodd-trail'),
  (2, ''),
  (3, ''),
  (4, ''),
  (5, ''),
  (6, ''),
  (7, ''),
  (8, ''),
  (9, ''),
  (10, ''),
  (11, ''),
  (12, ''),
  (13, ''),
  (14, ''),
  (15, ''),
  (16, ''),
  (17, ''),
  (18, ''),
  (19, ''),
  (20, '')
on conflict (sign_number) do nothing;

create table if not exists admin_sessions (
  token_hash text primary key,
  expires_at timestamptz not null
);

create table if not exists app_kv (
  name text primary key,
  value text not null,
  created_at timestamptz not null default now()
);
