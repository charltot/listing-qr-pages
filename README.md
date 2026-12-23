# Listing QR pages

Reusable, mobile-first listing pages for Troy Charlton, eXp Realty.

## Public URLs

- `/` current listings
- `/listings/1608-dodd-trail` permanent listing page for neighbor postcards
- `/sign/1` through `/sign/20` numbered yard-sign QR routes

`/sign/1` is assigned to 1608 Dodd Trail by default. Reassign signs on `/admin` without reprinting the QR codes.

## Add a listing

1. Put photos in `public/listings/<slug>/`.
2. Add the listing object in `src/lib/listings.ts`.
3. Assign a yard sign on `/admin` if you want a numbered QR code to open it.

## Admin

`/admin` shows neighbor opt-ins, buyer showing requests, CSV export, and sign assignments. Listing pages stay public.

On this development machine, if `ADMIN_PASSWORD` is unset, the local password is `local-dev-admin`. The published app uses the generated `ADMIN_PASSWORD` secret.

## Local run

```bash
env -u DATABASE_URL npm run dev
```
