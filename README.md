# webspark-week-2025-main

This project can run in two modes:

- Vercel deployment using `api/image-assets.js` with Vercel Postgres
- Local XAMPP/PHP fallback using `db/image_assets.php`

## Vercel setup

1. Import the repository into Vercel.
2. Add a Vercel Postgres database to the project.
3. Run the SQL in `db/image_assets.postgres.sql` against that database.
4. Deploy.

On Vercel, the frontend requests `api/image-assets`.

## Local fallback

If you still run the site through XAMPP, the frontend falls back to `db/image_assets.php` when `/api/image-assets` is not available.