create table if not exists help_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  name text not null, contact text not null, incident text, needs text[] default '{}',
  injured boolean default false, people int default 1,
  lat double precision, lng double precision, address text, notes text,
  status text default 'new'
);
-- Only the server (service role key) may read/write. No public access.
alter table help_requests enable row level security;
