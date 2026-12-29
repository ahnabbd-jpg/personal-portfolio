# Ahnab Tahmid — Personal Portfolio

A responsive personal portfolio and lightweight content platform, built with **Next.js 15, React, TypeScript and Supabase**. This repository is the implementation for Ahnab Tahmid and follows the feature direction of the supplied portfolio reference.

## Features

### Public website
- Responsive layout with mobile navigation and dark/light theme preference.
- About section, skills, selected projects, writing and contact form.
- Live project search and tag filters.
- Project case-study routes at `/projects/[slug]` with overview, architecture, challenges, demo and repository links.
- Markdown blog articles at `/blog/[slug]` with GitHub-flavoured Markdown.
- Printable A4 résumé at `/resume` (browser Print → Save as PDF).
- GitHub profile and latest public repositories API at `/api/github` (cached for one hour).
- Contact form stores messages server-side in Supabase.

### Admin
- Supabase Auth sign-in at `/admin`.
- Add and delete projects and articles; review and delete contact messages.
- Supabase tables also include skills, experience/education timeline, services, testimonials and page-view analytics foundations.

### Stack
| Layer | Technology |
|---|---|
| Frontend | Next.js App Router, React, TypeScript |
| Styling | Responsive CSS, CSS variables, Lucide icons |
| Database | Supabase Postgres |
| Authentication | Supabase Auth |
| Markdown | react-markdown + remark-gfm |
| Hosting | Vercel |
| Source control | GitHub |

## Run locally

1. Install Node.js 20 or newer.
2. Clone the repository and run `npm install`.
3. Copy `.env.example` to `.env.local` and set the Supabase values.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. Then run `supabase/migrations/20261229_portfolio_expansion.sql`.
6. In Supabase Authentication, create your own admin user. Keep public sign-ups disabled.
7. Run `npm run dev` and open http://localhost:3000.

## Environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
GITHUB_USERNAME=ahnabbd-jpg
```

The service-role key is server-only. Never prefix it with `NEXT_PUBLIC_` or commit it.

## Personalise the content

- Edit `lib/profile.ts` to add your real résumé summary, contact email, education and experience.
- Replace the sample projects and welcome article in `lib/data.ts`.
- Add projects and posts from `/admin`; after the migration, project slugs are generated from their titles.
- Add real experience, education, services and testimonials to their Supabase tables when you are ready.
- Replace the generic LinkedIn link in the homepage with your own profile.

No education, employment history, résumé PDF, or personal contact email has been invented for this starter.

## Deploy to Vercel

1. Import `ahnabbd-jpg/personal-portfolio` into Vercel.
2. Add the environment variables above in Project Settings → Environment Variables.
3. Deploy the `main` branch.
4. Run both SQL scripts in Supabase before using database-backed features.

## Security notes

- Never commit `.env.local` or expose the Supabase service-role key to client components.
- Disable public Supabase Auth sign-ups and create only trusted admin users.
- The included authenticated RLS policies are suitable only for a single-owner project with sign-ups disabled. For multi-admin use, replace them with an explicit admin-role check.
- The contact endpoint validates fields and stores them on the server. Add rate limiting or CAPTCHA before high-traffic production use.
- The public GitHub API endpoint is cached and uses only public profile/repository data.

## License

MIT for this project. Third-party packages retain their own licenses.
