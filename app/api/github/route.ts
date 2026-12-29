import { NextResponse } from "next/server";
export const revalidate = 3600;
export async function GET() {
  const username = process.env.GITHUB_USERNAME || "ahnabbd-jpg";
  try {
    const headers = { Accept: "application/vnd.github+json", "User-Agent": "Ahnab-Tahmid-Portfolio" };
    const [userRes, repoRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8&type=owner`, { headers, next: { revalidate: 3600 } }),
    ]);
    if (!userRes.ok || !repoRes.ok) return NextResponse.json({ error: "GitHub data is temporarily unavailable." }, { status: 502 });
    const [user, repositories] = await Promise.all([userRes.json(), repoRes.json()]);
    return NextResponse.json({
      profile: { login: user.login, name: user.name, avatar_url: user.avatar_url, bio: user.bio, public_repos: user.public_repos, followers: user.followers, html_url: user.html_url },
      repositories: repositories.map((repo: any) => ({ name: repo.name, description: repo.description, html_url: repo.html_url, language: repo.language, stargazers_count: repo.stargazers_count, updated_at: repo.updated_at })),
    });
  } catch {
    return NextResponse.json({ error: "Could not load GitHub data." }, { status: 500 });
  }
}
