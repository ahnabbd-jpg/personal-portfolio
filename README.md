# Ahnab Tahmid — Personal Portfolio

A responsive Next.js portfolio starter with project search/filtering, project detail modal, Markdown-ready articles, theme switcher, contact form API, Supabase data, and a Supabase Auth admin dashboard.

## Tech stack
- Next.js App Router, React, TypeScript
- Supabase database and authentication
- Responsive CSS, Lucide icons

## Run locally
1. Install Node.js 20 or newer.
2. Clone this repository and run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase project URL, anon key, and service role key.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. In Supabase Authentication, create your admin user. Keep sign-ups disabled; create admin accounts yourself.
6. Run `npm run dev` and open http://localhost:3000.

## Deploy to Vercel
Import this GitHub repository into Vercel, add the three environment variables from `.env.example`, and deploy. Redeploy after changing environment variables.

## Admin
Visit `/admin` and sign in with the Supabase Auth user you created. The dashboard currently supports adding and deleting projects/articles and viewing/deleting contact messages. Extend the form to edit records and upload project images before treating it as a complete CMS.

## Important security notes
- Never commit `.env.local` or expose the Supabase service role key in browser code.
- The contact API uses the service role key server-side only. Add rate limiting / CAPTCHA before public production use.
- The included RLS policies allow any authenticated account to manage content. Keep public sign-ups disabled and create only trusted admin accounts. For multi-user production, restrict policies to an admin role.
- Replace placeholder copy, social links, and contact email with your real details.

## Next improvements
Add resume PDF, real education/work timeline data, image storage bucket, post Markdown rendering and reading-time display, post view-count RPC, and analytics events.
