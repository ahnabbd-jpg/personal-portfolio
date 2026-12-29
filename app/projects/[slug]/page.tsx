import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import Link from "next/link";
export const revalidate = 300;
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) notFound();
  const db = createClient(url, key);
  const { data } = await db.from("projects").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (!data) notFound();
  return <main style={{maxWidth:850,margin:"70px auto",padding:"0 24px",color:"var(--text)"}}>
    <Link href="/#projects">← All projects</Link><p style={{color:"var(--accent)",marginTop:40}}>PROJECT CASE STUDY</p>
    <h1 style={{fontSize:"clamp(38px,7vw,64px)",letterSpacing:"-2px"}}>{data.title}</h1>
    <p style={{fontSize:19,lineHeight:1.8,color:"var(--muted)"}}>{data.description}</p>
    {data.image_url && <img src={data.image_url} alt={data.title} style={{width:"100%",maxHeight:430,objectFit:"cover",borderRadius:8,margin:"25px 0"}}/>}
    {data.tags?.length>0 && <p>{data.tags.map((tag:string)=><span key={tag} style={{marginRight:8}}>{tag}</span>)}</p>}
    <section style={{marginTop:40}}><h2>Overview</h2><p style={{whiteSpace:"pre-wrap",lineHeight:1.8}}>{data.details || data.description}</p></section>
    {data.architecture && <section style={{marginTop:32}}><h2>Architecture</h2><p style={{whiteSpace:"pre-wrap",lineHeight:1.8}}>{data.architecture}</p></section>}
    {data.challenges && <section style={{marginTop:32}}><h2>Challenges & learnings</h2><p style={{whiteSpace:"pre-wrap",lineHeight:1.8}}>{data.challenges}</p></section>}
    <div style={{display:"flex",gap:20,marginTop:35}}>{data.demo_url && <a href={data.demo_url} target="_blank" rel="noreferrer">Live demo ↗</a>}{data.repo_url && <a href={data.repo_url} target="_blank" rel="noreferrer">GitHub ↗</a>}</div>
  </main>;
}
