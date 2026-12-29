import { profile } from "@/lib/profile";
import Link from "next/link";
import PrintButton from "./print-button";

export const metadata = { title: "Résumé — Ahnab Tahmid" };

export default function ResumePage() {
  return <main className="resume-page">
    <div className="resume-toolbar"><Link href="/">← Portfolio</Link><PrintButton /></div>
    <article className="resume-sheet">
      <header className="resume-header">
        <h1>{profile.name}</h1><p>{profile.headline}</p>
        <div className="resume-contact">
          {profile.location && <span>{profile.location}</span>}
          {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          {profile.links.map(link => <a key={link.label} href={link.url}>{link.label}</a>)}
        </div>
      </header>
      {profile.summary && <section><h2>Profile</h2><p>{profile.summary}</p></section>}
      {profile.experience.length > 0 && <section><h2>Experience</h2>{profile.experience.map((item, i) => <div className="resume-entry" key={i}><div><strong>{item.role}</strong><span>{item.period}</span></div><p>{item.organization}</p>{item.details && <p>{item.details}</p>}</div>)}</section>}
      {profile.education.length > 0 && <section><h2>Education</h2>{profile.education.map((item, i) => <div className="resume-entry" key={i}><div><strong>{item.qualification}</strong><span>{item.period}</span></div><p>{item.institution}</p>{item.details && <p>{item.details}</p>}</div>)}</section>}
      {profile.skills.length > 0 && <section><h2>Skills</h2><p>{profile.skills.join(" · ")}</p></section>}
      <p className="resume-note">Update your personal details in <code>lib/profile.ts</code> before publishing this résumé.</p>
    </article>
    <style>{`
      .resume-page{min-height:100vh;background:#e9ece7;color:#20251f;padding:28px 16px 60px;font:14px/1.6 Arial,sans-serif}
      .resume-toolbar{max-width:850px;margin:0 auto 18px;display:flex;justify-content:space-between}
      .resume-toolbar a{color:#273b25;text-decoration:none}.resume-toolbar button{border:0;background:#243b27;color:white;padding:10px 16px;border-radius:5px;cursor:pointer}
      .resume-sheet{max-width:850px;min-height:1050px;margin:auto;background:white;padding:64px 72px;box-shadow:0 12px 45px #17201718}
      .resume-header{border-bottom:2px solid #273b25;padding-bottom:24px}.resume-header h1{font-size:34px;letter-spacing:-1px;margin:0}.resume-header>p{font-size:16px;color:#61705d;margin:4px 0 14px}
      .resume-contact{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:12px}.resume-contact a{color:#385b36}
      .resume-sheet section{margin-top:30px}.resume-sheet h2{font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:#385b36;border-bottom:1px solid #dce2d9;padding-bottom:8px}
      .resume-entry{margin:15px 0}.resume-entry>div{display:flex;justify-content:space-between;gap:12px}.resume-entry span,.resume-entry p{color:#667064;font-size:12px}.resume-entry p{margin:3px 0}
      .resume-note{margin-top:42px;color:#92998f;font-size:10px}
      @media(max-width:600px){.resume-sheet{padding:32px 24px;min-height:0}.resume-entry>div{display:block}.resume-entry span{display:block}}
      @media print{.resume-page{background:white;padding:0}.resume-toolbar,.resume-note{display:none}.resume-sheet{box-shadow:none;max-width:none;min-height:0;padding:0}@page{size:A4;margin:18mm}}
    `}</style>
  </main>;
}
