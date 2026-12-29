import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ViewCounter from "./view-counter";
export const revalidate = 300;
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) notFound();
  const db = createClient(url, key);
  const { data } = await db.from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (!data) notFound();
  return <main style={{maxWidth:760,margin:"70px auto",padding:"0 24px",color:"var(--text)"}}><ViewCounter slug={slug} />
    <Link href="/#writing">← All writing</Link><p style={{color:"var(--accent)",marginTop:40}}>{data.category} · {new Date(data.created_at).toLocaleDateString("en",{month:"long",day:"numeric",year:"numeric"})}</p>
    <h1 style={{fontSize:"clamp(38px,7vw,60px)",letterSpacing:"-2px",lineHeight:1.08}}>{data.title}</h1>
    <p style={{fontSize:18,lineHeight:1.8,color:"var(--muted)"}}>{data.excerpt}</p>
    {data.cover_url && <img src={data.cover_url} alt="" style={{width:"100%",borderRadius:8,margin:"25px 0"}}/>}
    <article className="markdown-content"><ReactMarkdown remarkPlugins={[remarkGfm]}>{data.content}</ReactMarkdown></article>
    <style>{`.markdown-content{margin-top:40px;line-height:1.9;color:var(--text)}.markdown-content h2,.markdown-content h3{margin-top:2em}.markdown-content a{color:var(--accent)}.markdown-content pre{overflow:auto;padding:18px;background:var(--panel);border:1px solid var(--line);border-radius:6px}.markdown-content code{font-size:.9em}.markdown-content blockquote{border-left:3px solid var(--accent);padding-left:18px;color:var(--muted)}`}</style>
  </main>;
}
